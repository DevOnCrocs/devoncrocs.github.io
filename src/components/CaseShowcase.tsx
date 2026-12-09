"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react";
import { PORTFOLIO_CASES } from "@/data/portfolio";

const CASE_BY_ID = Object.fromEntries(PORTFOLIO_CASES.map((c) => [c.id, c]));

export function CaseShowcase() {
  const [activeId, setActiveId] = useState(PORTFOLIO_CASES[0].id);
  const activeCase = CASE_BY_ID[activeId] ?? PORTFOLIO_CASES[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left: Interactive Monograph Index */}
      <div
        role="tablist"
        aria-label="Selected architecture case studies"
        className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-5"
      >
        {PORTFOLIO_CASES.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(item.id)}
              className={`group flex w-full min-h-[84px] items-start justify-between gap-4 px-4 py-5 text-left transition-colors ${
                isSelected ? "bg-white" : "hover:bg-white/60"
              }`}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                    {item.index}
                  </span>
                  <span className="font-mono text-xs text-[var(--accent-signal)]">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-medium text-[var(--ink-primary)] sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">{item.clientType}</p>
              </div>
              <ArrowUpRight
                size={18}
                weight="bold"
                aria-hidden="true"
                className={`mt-1 shrink-0 transition-transform ${
                  isSelected
                    ? "translate-x-0.5 -translate-y-0.5 text-[var(--ink-primary)]"
                    : "text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right: Selected Case Monograph */}
      <div
        role="tabpanel"
        aria-label={activeCase.title}
        className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-9 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
          <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
            CASE {activeCase.index} / {activeCase.clientType}
          </span>
          <span className="font-mono text-xs font-medium text-[var(--accent-signal)]">
            {activeCase.category}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-medium tracking-tight text-[var(--ink-primary)]">
          {activeCase.title}
        </h3>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">BOTTLENECK</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeCase.problem}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
              ARCHITECTURE
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeCase.architecture}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
          <p className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">DELIVERABLES</p>
          <ul className="mt-3 space-y-2">
            {activeCase.deliverables.map((d) => (
              <li
                key={d}
                className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)]"
              >
                <CheckCircle
                  size={16}
                  weight="fill"
                  className="shrink-0 text-[var(--accent-signal)]"
                  aria-hidden="true"
                />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
          <p className="text-sm font-medium text-[var(--accent-signal)]">{activeCase.outcome}</p>
          <p className="font-mono text-xs text-[var(--ink-muted)]">
            {activeCase.stack.join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}
