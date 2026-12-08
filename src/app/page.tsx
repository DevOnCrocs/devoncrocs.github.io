import Link from "next/link";
import {
  Palette,
  Layout,
  Globe,
  Lightning,
  PhoneCall,
  ChatTeardropText,
  GitBranch,
  CheckCircle,
  Code,
  FilmStrip,
  Quotes,
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { BrandMark } from "@/components/BrandMark";
import { AutomationWorkbench } from "@/components/AutomationWorkbench";
import { FlyOverFilm } from "@/components/FlyOverFilm";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";
import { BLUEPRINT_CASES, TIMELINE_ERAS } from "@/data/portfolio";

const ERA_ICONS = [Palette, Layout, Globe, Lightning];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="studio-hero-card p-6 sm:p-10 lg:p-14">
              <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <div
                    data-layer="hero-badge"
                    className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-[#f9fbfb] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] ring-1 ring-[var(--border-hairline)]"
                  >
                    <BrandMark size={21} />
                    <span className="font-mono text-[var(--ink-primary)]">2008–Present</span>
                    <span>Brand, UI/UX, Web & AI Systems</span>
                  </div>

                  <h1 className="text-4xl font-medium tracking-[-0.03em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">
                    Eighteen years of craft,{" "}
                    <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                      automated to never miss.
                    </span>
                  </h1>

                  <p className="mt-5 max-w-prose text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                    Started in brand identity in 2008, evolved through UI/UX systems and custom
                    WordPress, and now shipping Next.js websites with AI-assisted engineering paired
                    with 24/7 AI Voice Receptionists and Missed-Call Text-Back.
                  </p>

                  {/* Hero CTA + 4 small 32px logo tiles beside the button */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      data-layer="hero-cta"
                      href="#contact"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_rgba(26,33,51,0.18)] transition-opacity hover:opacity-90"
                    >
                      Start a project brief
                    </a>

                    <div className="flex items-center gap-2" aria-label="Brand tile marks">
                      {[1, 2, 3, 4].map((tile) => (
                        <div
                          key={tile}
                          data-layer={`hero-tile-${tile}`}
                          className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-white shadow-[0_6px_14px_rgba(26,33,51,0.10)] ring-1 ring-[var(--border-hairline)]"
                        >
                          <BrandMark size={20} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Floating Hero Chips */}
                  <div className="mt-8 flex flex-wrap items-center gap-2.5">
                    <span
                      data-layer="hero-chip-1"
                      className="studio-chip inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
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
                      className="studio-chip inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                    >
                      <ChatTeardropText
                        size={14}
                        weight="duotone"
                        className="text-[var(--accent-signal)]"
                        aria-hidden="true"
                      />
                      11s Missed-Call Text-Back
                    </span>
                    <Link
                      href="/film/"
                      className="studio-chip inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                    >
                      <FilmStrip size={14} weight="duotone" aria-hidden="true" />
                      Watch 14.5s 3D Fly-Over
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <FlyOverFilm compact />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2008 - Present Timeline */}
        <section id="experience" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                Built on eighteen years,{" "}
                <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                  not overnight prompts.
                </span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                AI-assisted coding moves fast, but speed without visual hierarchy, UX structure, and
                clean architecture produces brittle websites. Each stage since 2008 feeds directly
                into what ships today.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE_ERAS.map((era, index) => {
                const Icon = ERA_ICONS[index] ?? Code;
                return (
                  <article
                    key={era.period}
                    data-layer={`era-card-${index + 1}`}
                    className="studio-card flex flex-col justify-between p-6"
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
                      <h3 className="text-base font-medium text-[var(--ink-primary)]">{era.role}</h3>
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

        {/* Services: Web Craft + AI Automations */}
        <section id="services" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                  Two disciplines,{" "}
                  <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                    one unified system.
                  </span>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  Your website wins attention and trust. Your AI automations make sure no call,
                  form submission, or follow-up slips through the cracks.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span
                  data-layer="chip-voice"
                  className="studio-chip inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                >
                  24/7 Voice AI
                </span>
                <span
                  data-layer="chip-sms"
                  className="studio-chip inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                >
                  Instant SMS Recovery
                </span>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div data-layer="service-web" className="studio-card p-7 sm:p-9">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f2f3f6] text-[var(--ink-primary)]">
                  <Code size={22} weight="duotone" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-medium text-[var(--ink-primary)]">
                  Web Design & Engineering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Conversion-focused websites built with brand clarity, accessible UI, and clean
                  front-end performance.
                </p>

                <ul className="mt-6 space-y-4">
                  <li className="border-t border-[var(--border-hairline)] pt-4">
                    <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                      Next.js & Static Edge Builds
                    </h4>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      Fast React applications exported cleanly for GitHub Pages, Vercel, or
                      Cloudflare with strong Core Web Vitals.
                    </p>
                  </li>
                  <li className="border-t border-[var(--border-hairline)] pt-4">
                    <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                      Brand Identity & UI/UX Architecture
                    </h4>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      Typography, color systems, and page structure designed from scratch so your
                      business looks established rather than templated.
                    </p>
                  </li>
                  <li className="border-t border-[var(--border-hairline)] pt-4">
                    <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                      WordPress Modernization & Vibe Coding
                    </h4>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      Rapid AI-assisted iteration guided by senior code review, taking existing
                      WordPress sites or fresh ideas to production without technical debt.
                    </p>
                  </li>
                </ul>
              </div>

              <div data-layer="service-ai" className="studio-card p-7 sm:p-9">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f0fdfa] text-[var(--accent-signal)]">
                  <PhoneCall size={22} weight="duotone" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-medium text-[var(--ink-primary)]">
                  AI Automations & Workflows
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Practical voice, SMS, and CRM pipelines that respond in seconds and book real
                  appointments onto your calendar.
                </p>

                <ul className="mt-6 space-y-4">
                  <li className="flex gap-3 border-t border-[var(--border-hairline)] pt-4">
                    <PhoneCall
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                        AI Voice Receptionist
                      </h4>
                      <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                        Answers inbound calls 24/7, qualifies caller needs, answers common service
                        questions, and books appointments directly into your calendar.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3 border-t border-[var(--border-hairline)] pt-4">
                    <ChatTeardropText
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                        Missed-Call Text-Back
                      </h4>
                      <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                        Sends an immediate, natural SMS whenever your team misses a call, keeping
                        the prospect engaged before they dial a competitor.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3 border-t border-[var(--border-hairline)] pt-4">
                    <GitBranch
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                        Custom Lead & CRM Workflows
                      </h4>
                      <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                        Connects web forms, SMS threads, calendars, and CRMs so every inquiry is
                        logged, tagged, and followed up automatically.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <AutomationWorkbench />
            </div>
          </div>
        </section>

        {/* System Blueprints + Featured Studio Note */}
        <section id="blueprints" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                Representative architectures,{" "}
                <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                  built for real operations.
                </span>
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {BLUEPRINT_CASES.map((item) => (
                <article
                  key={item.title}
                  className="studio-card flex flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                      {item.category}
                    </span>
                    <h3 className="mt-2 text-lg font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm">
                      <div>
                        <p className="font-medium text-[var(--ink-primary)]">Bottleneck</p>
                        <p className="mt-0.5 leading-relaxed text-[var(--ink-secondary)]">
                          {item.problem}
                        </p>
                      </div>
                      <div>
                        <p className="font-medium text-[var(--ink-primary)]">Architecture</p>
                        <p className="mt-0.5 leading-relaxed text-[var(--ink-secondary)]">
                          {item.architecture}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                    <p className="text-xs font-medium text-[var(--accent-signal)]">
                      {item.result}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[#f9fbfb] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)] ring-1 ring-[var(--border-hairline)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Testimonial / Craft Principle Card with crisp white edge */}
            <div
              data-layer="testimonial-card"
              className="studio-card mt-10 border-[6px] border-white bg-[#f9fbfb] p-7 sm:p-10"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <Quotes
                    size={28}
                    weight="duotone"
                    className="mb-3 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                  <p className="text-xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                    &ldquo;Good automation feels invisible to the customer,{" "}
                    <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                      and unmistakable on your calendar.&rdquo;
                    </span>
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    href="/film/"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] shadow-xs ring-1 ring-[var(--border-hairline)] transition-colors hover:bg-[#f2f3f6]"
                  >
                    <FilmStrip size={16} weight="duotone" aria-hidden="true" />
                    Preview 3D Fly-Over Film
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Project Brief */}
        <section id="contact" className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                Project Intake
              </span>
              <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                Ready to ship{" "}
                <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                  the next version?
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Share what you are building and where leads are slipping today. You will get a
                direct technical breakdown covering scope, timeline, and the right stack for your
                budget.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[var(--ink-secondary)]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle
                    size={18}
                    weight="fill"
                    className="shrink-0 text-[var(--accent-signal)]"
                    aria-hidden="true"
                  />
                  <span>Direct collaboration with an 18-year senior designer & developer</span>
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

      <footer
        data-layer="footer-card"
        className="border-t border-[var(--border-hairline)] bg-white/70 py-8 text-[var(--ink-secondary)]"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <BrandMark size={18} />
            <span className="font-medium text-[var(--ink-primary)]">DevOnCrocs</span>
            <span aria-hidden="true">/</span>
            <span>Brand Identity, UI/UX, Web & AI Automations (2008–Present)</span>
          </div>
          <div className="flex items-center gap-4 font-mono">
            <Link href="/film/" className="hover:text-[var(--ink-primary)]">
              3D Fly-Over (/film)
            </Link>
            <span>Next.js Static Export</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
