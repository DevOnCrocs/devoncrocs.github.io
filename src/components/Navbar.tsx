"use client";

import { useState } from "react";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#experience", label: "2008–Present" },
  { href: "/#contact", label: "Start a project" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#f8f9fb]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink-primary)]"
        >
          <BrandMark size={22} />
          <span>DevOnCrocs</span>
          <span className="hidden font-mono text-xs font-normal text-[var(--ink-muted)] sm:inline">
            / Est. 2008
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isCta = link.href === "/#contact";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isCta
                    ? "ml-3 inline-flex min-h-[44px] items-center rounded-full bg-[var(--ink-primary)] px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                    : "inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-normal text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white text-[var(--ink-primary)] md:hidden"
        >
          {mobileOpen ? (
            <X size={20} weight="bold" aria-hidden="true" />
          ) : (
            <List size={20} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
