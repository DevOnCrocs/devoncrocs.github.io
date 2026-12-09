import {
  Palette,
  Layout,
  Globe,
  Lightning,
  PhoneCall,
  ChatTeardropText,
  CheckCircle,
  Code,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { BrandMark } from "@/components/BrandMark";
import { HeroMotion } from "@/components/HeroMotion";
import { Footer } from "@/components/Footer";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";
import { SERVICE_OFFERS, TIMELINE_ERAS } from "@/data/portfolio";

const ERA_ICONS = [Palette, Layout, Globe, Lightning];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <HeroMotion>
        <main className="flex-1">
          {/* Hero — Reverted wide centered studio floor layout */}
          <section className="pt-12 pb-10 sm:pt-16 lg:pt-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-4xl text-center">
                <div
                  data-hero-fade
                  data-layer="hero-badge"
                  className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] shadow-[0_2px_10px_rgba(26,33,51,0.05)] ring-1 ring-[var(--border-hairline)]"
                >
                  <BrandMark size={21} />
                  <span className="font-mono text-[var(--ink-primary)]">2008–Present</span>
                  <span>Brand, UI/UX, Web &amp; AI Systems</span>
                </div>

                <h1
                  data-hero-fade
                  className="text-4xl font-medium tracking-[-0.03em] text-[var(--ink-primary)] sm:text-5xl lg:text-[4rem] lg:leading-[1.03]"
                >
                  Eighteen years of craft,{" "}
                  <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                    automated to never miss.
                  </span>
                </h1>

                <p
                  data-hero-fade
                  className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
                >
                  Started in brand identity in 2008, evolved through UI/UX systems and custom
                  WordPress, and now shipping Next.js websites with AI-assisted engineering paired
                  with 24/7 AI Voice Receptionists and Missed-Call Text-Back.
                </p>

                {/* Hero CTA + 4 small 32px logo tiles */}
                <div
                  data-hero-fade
                  className="mt-8 flex flex-wrap items-center justify-center gap-4"
                >
                  <a
                    data-layer="hero-cta"
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_rgba(26,33,51,0.18)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Start a project brief
                  </a>

                  <div className="flex items-center gap-2" aria-label="Brand tile marks">
                    {[1, 2, 3, 4].map((tile) => (
                      <div
                        key={tile}
                        data-layer={`hero-tile-${tile}`}
                        className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-white shadow-[0_6px_14px_rgba(26,33,51,0.10)] ring-1 ring-[var(--border-hairline)] transition-transform duration-300 hover:-translate-y-1"
                      >
                        <BrandMark size={20} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Hero Chips */}
                <div
                  data-hero-fade
                  className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
                >
                  <span
                    data-layer="hero-chip-1"
                    className="studio-chip inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <PhoneCall
                      size={14}
                      weight="duotone"
                      className="text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    420ms AI Voice Receptionist
                  </span>
                  <span
                    data-layer="hero-chip-2"
                    className="studio-chip inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <ChatTeardropText
                      size={14}
                      weight="duotone"
                      className="text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    11s Missed-Call Text-Back
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 2008 - Present Timeline (Reverted 4-card grid) */}
          <section id="experience" data-reveal-section className="py-14 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                  Built on eighteen years,{" "}
                  <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                    not overnight prompts.
                  </span>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  AI-assisted coding moves fast, but speed without visual hierarchy, UX structure,
                  and clean architecture produces brittle websites. Each stage since 2008 feeds
                  directly into what ships today.
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {TIMELINE_ERAS.map((era, index) => {
                  const Icon = ERA_ICONS[index] ?? Code;
                  return (
                    <article
                      key={era.period}
                      data-layer={`era-card-${index + 1}`}
                      className="studio-card flex flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1.5"
                    >
                      <div>
                        <div className="mb-4 flex items-center justify-between">
                          <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                            {era.period}
                          </span>
                          <Icon
                            size={20}
                            weight="duotone"
                            className="text-[var(--ink-primary)]"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="text-base font-medium text-[var(--ink-primary)]">
                          {era.role}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {era.summary}
                        </p>
                      </div>

                      <ul className="mt-5 space-y-1.5 border-t border-[var(--border-hairline)] pt-4">
                        {era.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]"
                          >
                            <CheckCircle
                              size={14}
                              weight="fill"
                              className="shrink-0 text-[var(--accent-signal)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Productized One-Man Agency Service Packages */}
          <section
            id="services"
            data-reveal-section
            className="bg-[var(--bg-dark)] py-16 text-white sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium text-teal-400">
                  HOW WE WORK TOGETHER
                </p>
                <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-white sm:text-4xl">
                  Senior execution without agency overhead.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  Every project is designed, coded, and wired directly by one senior principal.
                  Choose a focused web build, an AI automation setup, or the complete system.
                </p>
              </div>

              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                {SERVICE_OFFERS.map((offer) => (
                  <article
                    key={offer.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium text-teal-400">
                          {offer.tag}
                        </span>
                        <span className="font-mono text-xs text-slate-400">{offer.cadence}</span>
                      </div>

                      <h3 className="mt-3 text-xl font-medium text-white">{offer.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">{offer.summary}</p>

                      <ul className="mt-6 space-y-2.5 border-t border-slate-800 pt-5">
                        {offer.included.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                            <CheckCircle
                              size={16}
                              weight="fill"
                              className="mt-0.5 shrink-0 text-teal-400"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 border-t border-slate-800 pt-5">
                      <p className="text-xs text-slate-400">{offer.bestFor}</p>
                      <a
                        href="#contact"
                        className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-opacity hover:opacity-90"
                      >
                        <span>Scope this package</span>
                        <ArrowRight size={15} weight="bold" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Contact / Project Brief */}
          <section id="contact" data-reveal-section className="py-16 sm:py-24">
            <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                  PROJECT INTAKE
                </p>
                <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                  Ready to ship the next version?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  Share what you are building and where leads are slipping today. You will get a
                  direct technical breakdown covering scope, timeline, and the right stack for
                  your budget.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[var(--ink-secondary)]">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle
                      size={18}
                      weight="fill"
                      className="shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <span>Direct collaboration with an 18-year senior designer &amp; developer</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle
                      size={18}
                      weight="fill"
                      className="shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <span>Clean Next.js or WordPress code you own completely</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle
                      size={18}
                      weight="fill"
                      className="shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <span>Tested AI Voice, Missed-Call Text-Back, and CRM handoffs</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <ProjectBriefForm />
              </div>
            </div>
          </section>
        </main>
      </HeroMotion>

      <Footer />
    </div>
  );
}
