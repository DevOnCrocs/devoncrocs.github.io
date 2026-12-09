"use client";

import { useState } from "react";
import {
  PhoneCall,
  ChatTeardropText,
  GitBranch,
  CheckCircle,
  Clock,
  Play,
} from "@phosphor-icons/react";
import { AUTOMATION_SCENARIOS, type AutomationScenario } from "@/data/portfolio";

const SCENARIO_ICONS: Record<AutomationScenario["id"], typeof PhoneCall> = {
  voice: PhoneCall,
  textback: ChatTeardropText,
  workflow: GitBranch,
};

export function AutomationWorkbench() {
  const [activeId, setActiveId] = useState<AutomationScenario["id"]>("voice");
  const [visibleSteps, setVisibleSteps] = useState<number>(4);

  const activeScenario =
    AUTOMATION_SCENARIOS.find((item) => item.id === activeId) ?? AUTOMATION_SCENARIOS[0];

  function handleSelectScenario(id: AutomationScenario["id"]) {
    setActiveId(id);
    setVisibleSteps(4);
  }

  function handleReplay() {
    setVisibleSteps(1);
    setTimeout(() => setVisibleSteps(2), 350);
    setTimeout(() => setVisibleSteps(3), 750);
    setTimeout(() => setVisibleSteps(4), 1150);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[var(--accent-signal)]"
          />
          <span className="font-mono text-xs font-medium text-[var(--ink-primary)]">
            Live Automation Workbench
          </span>
        </div>
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#f2f3f6] px-3 py-1 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-slate-200/70"
        >
          <Play size={12} weight="fill" aria-hidden="true" />
          Replay
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Select automation workflow preview"
        className="grid grid-cols-3 gap-1 border-b border-[var(--border-hairline)] bg-[#f9fbfb] p-1.5"
      >
        {AUTOMATION_SCENARIOS.map((scenario) => {
          const Icon = SCENARIO_ICONS[scenario.id];
          const isSelected = scenario.id === activeId;
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectScenario(scenario.id)}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                isSelected
                  ? "bg-white text-[var(--ink-primary)] shadow-[0_4px_12px_rgba(26,33,51,0.08)] ring-1 ring-[var(--border-hairline)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <Icon
                size={16}
                weight={isSelected ? "duotone" : "regular"}
                className={isSelected ? "text-[var(--accent-signal)]" : ""}
                aria-hidden="true"
              />
              <span className="truncate">{scenario.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#f9fbfb] px-3.5 py-2.5 text-xs ring-1 ring-[var(--border-hairline)]">
          <div className="flex items-center gap-2 text-[var(--ink-primary)]">
            <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-primary)] ring-1 ring-[var(--border-hairline)]">
              {activeScenario.badge}
            </span>
            <span className="font-medium">{activeScenario.trigger}</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[var(--accent-signal)]">
            <Clock size={14} weight="bold" aria-hidden="true" />
            <span>{activeScenario.latency}</span>
          </div>
        </div>

        <ol className="space-y-2.5" aria-live="polite">
          {activeScenario.steps.slice(0, visibleSteps).map((step, idx) => {
            const isSystem =
              step.actor === "AI Voice" ||
              step.actor === "SMS Engine" ||
              step.actor === "Workflow" ||
              step.actor === "Calendar" ||
              step.actor === "CRM";

            return (
              <li
                key={`${activeScenario.id}-${idx}`}
                className={`rounded-2xl px-4 py-3 text-sm ring-1 ${
                  isSystem
                    ? "bg-[#f9fbfb] ring-[var(--border-hairline)]"
                    : "bg-white ring-[var(--border-hairline)]"
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-medium ${
                      isSystem ? "text-[var(--accent-signal)]" : "text-[var(--ink-primary)]"
                    }`}
                  >
                    {step.actor}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {step.time}
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-[var(--ink-primary)]">
                  {step.message}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3.5 text-xs font-medium text-[var(--accent-signal)]">
          <CheckCircle size={16} weight="fill" aria-hidden="true" />
          <span>{activeScenario.outcome}</span>
        </div>
      </div>
    </div>
  );
}
