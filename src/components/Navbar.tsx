"use client";

import { useState } from "react";
import Link from "next/link";
import { List, X, FilmStrip } from "@phosphor-icons/react";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "/#experience", label: "2008–Present" },
  { href: "/#services", label: "Capabilities" },
  { href: "/#blueprints", label: "Systems" },
  { href: "/film/", label: "3D Fly-Over" },
  { href: "/#contact", label: "Start a project" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#f9fbfb]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium tracking-tight text-[var(--ink-primary)] shadow-[0_2px_10px_rgba(26,33,51,0.06)] ring-1 ring-[var(--border-hairline)]"
        >
          <BrandMark size={21} />
          <span>DevOnCrocs</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isCta = link.href === "/#contact";
            const isFilm = link.href === "/film/";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isCta
                    ? "ml-2 inline-flex min-h-[44px] items-center rounded-full bg-[var(--ink-primary)] px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                    : isFilm
                      ? "inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-white/80"
                      : "inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-normal text-[var(--ink-secondary)] transition-colors hover:bg-white/80 hover:text-[var(--ink-primary)]"
                }
              >
                {isFilm && <FilmStrip size={16} weight="duotone" aria-hidden="true" />}
                <span>{link.label}</span>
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
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white text-[var(--ink-primary)] shadow-xs ring-1 ring-[var(--border-hairline)] md:hidden"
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
                className="flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium text-[var(--ink-primary)] hover:bg-[#f2f3f6]"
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
