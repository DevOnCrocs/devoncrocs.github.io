import Link from "next/link";
import {
  LinkedinLogo,
  InstagramLogo,
  YoutubeLogo,
  MapPin,
  ArrowUp,
} from "@phosphor-icons/react/dist/ssr";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer
      data-layer="footer-card"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[#f4f7fb] pt-14 text-[var(--ink-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand + Description + Social Icon Tiles */}
        <div className="flex flex-col justify-between gap-6 pb-10 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[var(--ink-primary)]">
              <BrandMark size={28} />
              <span className="text-base font-semibold tracking-tight">DevOnCrocs</span>
            </Link>
            <p className="max-w-md text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              AI-forward web development &amp; automation studio delivering brand identity, UI/UX,
              Next.js sites, and 24/7 AI systems since 2008.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--ink-primary)] shadow-[0_4px_12px_rgba(26,33,51,0.06)] ring-1 ring-[var(--border-hairline)] transition-transform hover:-translate-y-0.5"
            >
              <LinkedinLogo size={18} weight="bold" aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--ink-primary)] shadow-[0_4px_12px_rgba(26,33,51,0.06)] ring-1 ring-[var(--border-hairline)] transition-transform hover:-translate-y-0.5"
            >
              <InstagramLogo size={18} weight="bold" aria-hidden="true" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--ink-primary)] shadow-[0_4px_12px_rgba(26,33,51,0.06)] ring-1 ring-[var(--border-hairline)] transition-transform hover:-translate-y-0.5"
            >
              <YoutubeLogo size={18} weight="fill" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="Location & Contact"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--ink-primary)] shadow-[0_4px_12px_rgba(26,33,51,0.06)] ring-1 ring-[var(--border-hairline)] transition-transform hover:-translate-y-0.5"
            >
              <MapPin size={18} weight="fill" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-2 gap-8 border-t border-[var(--border-hairline)] py-10 sm:grid-cols-4">
          <div>
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--ink-primary)]">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-[var(--ink-primary)]">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--ink-primary)]">
                  Services
                </a>
              </li>
              <li>
                <a href="#blueprints" className="hover:text-[var(--ink-primary)]">
                  Systems
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--ink-primary)]">
              STUDIO
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#experience" className="hover:text-[var(--ink-primary)]">
                  2008–Present
                </a>
              </li>
              <li>
                <Link href="/film/" className="hover:text-[var(--ink-primary)]">
                  3D Fly-Over
                </Link>
              </li>
              <li>
                <a href="#contact" className="hover:text-[var(--ink-primary)]">
                  Start a project
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--ink-primary)]">
              SERVICES
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="hover:text-[var(--ink-primary)]">
                  Brand &amp; UI/UX Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--ink-primary)]">
                  Next.js &amp; WordPress
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--ink-primary)]">
                  AI Voice Receptionist
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--ink-primary)]">
                  Missed-Call Text-Back
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--ink-primary)]">
                  Custom AI Workflows
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--ink-primary)]">
              GET IN TOUCH
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:hello@devoncrocs.com"
                  className="font-semibold text-[var(--ink-primary)] hover:underline"
                >
                  hello@devoncrocs.com
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin size={14} weight="regular" aria-hidden="true" />
                <span>Remote &amp; worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Scroll-to-Top */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] py-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>&copy; 2008–2026 DevOnCrocs. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#services" className="hover:text-[var(--ink-primary)]">
              Capabilities
            </a>
            <a href="#blueprints" className="hover:text-[var(--ink-primary)]">
              Architecture
            </a>
            <a href="#contact" className="hover:text-[var(--ink-primary)]">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Oversized Statement Banner */}
      <div className="relative mx-auto max-w-6xl px-4 pt-2 sm:px-6 lg:px-8">
        <p
          aria-hidden="true"
          className="select-none text-[clamp(2.5rem,9vw,7.25rem)] font-bold leading-[0.82] tracking-[-0.04em] text-[var(--ink-primary)]"
        >
          Let&apos;s create what&apos;s next.
        </p>

        <a
          href="#"
          aria-label="Back to top"
          className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--ink-primary)] shadow-[0_6px_18px_rgba(26,33,51,0.12)] ring-1 ring-[var(--border-hairline)] transition-transform hover:-translate-y-0.5 sm:right-6 lg:right-8"
        >
          <ArrowUp size={16} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
