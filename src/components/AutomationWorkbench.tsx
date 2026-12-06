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
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[var(--accent-signal)]"
          />
          <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
            Automation Preview
          </span>
        </div>
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-slate-100"
        >
          <Play size={13} weight="fill" aria-hidden="true" />
          Replay flow
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Select automation workflow preview"
        className="grid grid-cols-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-1.5 gap-1"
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
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isSelected
                  ? "bg-white text-[var(--text-primary)] shadow-xs ring-1 ring-[var(--border-subtle)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon
                size={16}
                weight={isSelected ? "duotone" : "regular"}
                className={isSelected ? "text-[var(--accent-primary)]" : ""}
                aria-hidden="true"
              />
              <span className="truncate">{scenario.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[var(--bg-canvas)] px-3 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-[var(--text-primary)]">
            <span className="rounded bg-[var(--accent-tint)] px-2 py-0.5 font-mono font-semibold text-[var(--accent-primary)]">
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
                className={`rounded-xl border px-3.5 py-2.5 text-sm ${
                  isSystem
                    ? "border-blue-100 bg-[var(--accent-tint)]/55"
                    : "border-[var(--border-subtle)] bg-white"
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isSystem ? "text-[var(--accent-primary)]" : "text-[var(--text-primary)]"
                    }`}
                  >
                    {step.actor}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {step.time}
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-[var(--text-primary)]">
                  {step.message}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs font-medium text-[var(--accent-signal)]">
          <CheckCircle size={16} weight="fill" aria-hidden="true" />
          <span>Outcome: {activeScenario.outcome}</span>
        </div>
      </div>
    </div>
  );
}
