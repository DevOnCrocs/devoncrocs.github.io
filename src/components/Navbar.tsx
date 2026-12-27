"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "/#experience", label: "2008–Present" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Start a project" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollState, setScrollState] = useState<"top" | "hero-scrolled" | "light">("top");

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      const heroEl = document.querySelector<HTMLElement>('section[aria-label="DevOnCrocs Hero"]');
      const heroBottom = heroEl ? heroEl.offsetHeight - 64 : 680;

      if (y <= 20) {
        setScrollState("top");
      } else if (y < heroBottom) {
        setScrollState("hero-scrolled");
      } else {
        setScrollState("light");
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const isDarkText = scrollState === "light";

  const headerClass =
    scrollState === "top"
      ? "fixed inset-x-0 top-0 z-40 border-b border-transparent bg-transparent transition-all duration-300"
      : scrollState === "hero-scrolled"
        ? "fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#151517]/75 backdrop-blur-xl transition-all duration-300"
        : "fixed inset-x-0 top-0 z-40 border-b border-[var(--border-hairline)] bg-[#f8f9fb]/75 backdrop-blur-xl transition-all duration-300";

  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={`inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold tracking-tight transition-colors ${
            isDarkText ? "text-[var(--ink-primary)]" : "text-[#ededed]"
          }`}
        >
          <BrandMark size={22} />
          <span>DevOnCrocs</span>
          <span
            className={`hidden font-mono text-xs font-normal sm:inline ${
              isDarkText ? "text-[var(--ink-muted)]" : "text-[#a1a1a1]"
            }`}
          >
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
                    ? isDarkText
                      ? "ml-3 inline-flex min-h-[44px] items-center rounded-full bg-[var(--ink-primary)] px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                      : "ml-3 inline-flex min-h-[44px] items-center rounded-full bg-[#ededed] px-5 py-2 text-sm font-medium text-[#151517] transition-opacity hover:opacity-90"
                    : isDarkText
                      ? "inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-normal text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                      : "inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-normal text-[#a1a1a1] transition-colors hover:text-[#ededed]"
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
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border md:hidden ${
            isDarkText
              ? "border-[var(--border-hairline)] bg-white/80 text-[var(--ink-primary)] backdrop-blur-md"
              : "border-white/15 bg-white/5 text-[#ededed] backdrop-blur-md"
          }`}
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
          className={`border-t px-4 py-3 backdrop-blur-xl md:hidden ${
            isDarkText
              ? "border-[var(--border-hairline)] bg-[#f8f9fb]/95 text-[var(--ink-primary)]"
              : "border-white/10 bg-[#151517]/95 text-[#ededed]"
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium ${
                  isDarkText ? "hover:bg-black/5" : "hover:bg-white/10"
                }`}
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
