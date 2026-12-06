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
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { AutomationWorkbench } from "@/components/AutomationWorkbench";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";
import { BLUEPRINT_CASES, TIMELINE_ERAS } from "@/data/portfolio";

const ERA_ICONS = [Palette, Layout, Globe, Lightning];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                />
                <span className="font-mono text-[var(--text-primary)]">2008–Present</span>
                <span>18+ years in brand, UI/UX, and web engineering</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Websites engineered to convert, paired with AI systems that answer every lead.
              </h1>

              <p className="mt-5 max-w-prose text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                I started in brand identity in 2008, spent a decade building UI/UX systems and
                custom WordPress sites, and now ship Next.js applications with AI-assisted
                engineering and practical automations like AI Voice Receptionists and Missed-Call
                Text-Back.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start a project brief
                </a>
                <a
                  href="#experience"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-slate-50"
                >
                  See the 2008–Present path
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6">
                <div>
                  <dt className="text-xs font-medium text-[var(--text-muted)]">Experience</dt>
                  <dd className="mt-1 font-mono text-lg font-bold text-[var(--text-primary)]">
                    18+ yrs
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--text-muted)]">Web Stack</dt>
                  <dd className="mt-1 font-mono text-lg font-bold text-[var(--text-primary)]">
                    Next.js / WP
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--text-muted)]">AI Ops</dt>
                  <dd className="mt-1 font-mono text-lg font-bold text-[var(--text-primary)]">
                    Voice & SMS
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <AutomationWorkbench />
            </div>
          </div>
        </section>

        {/* 2008 - Present Timeline */}
        <section id="experience" className="border-b border-[var(--border-subtle)] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Eighteen years of craft behind modern AI-speed delivery.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                AI-assisted coding moves fast, but speed without visual hierarchy, UX structure, and
                clean architecture produces brittle websites. Each stage since 2008 feeds directly
                into how systems are built today.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE_ERAS.map((era, index) => {
                const Icon = ERA_ICONS[index] ?? Code;
                return (
                  <article
                    key={era.period}
                    className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 p-5"
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                          {era.period}
                        </span>
                        <Icon
                          size={20}
                          weight="duotone"
                          className="text-[var(--text-primary)]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">{era.role}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {era.summary}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                      {era.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[var(--text-primary)]"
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
        <section id="services" className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Two connected disciplines under one roof.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                Your website wins attention and trust. Your AI automations make sure no call,
                form submission, or follow-up slips through the cracks.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {/* Pillar 1 */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 sm:p-8">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-tint)] text-[var(--accent-primary)]">
                  <Code size={24} weight="duotone" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Web Design & Engineering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  Conversion-focused websites built with brand clarity, accessible UI, and clean
                  front-end performance.
                </p>

                <ul className="mt-6 space-y-4">
                  <li className="border-t border-[var(--border-subtle)] pt-4">
                    <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                      Next.js & Static Edge Builds
                    </h4>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      Fast React applications exported cleanly for GitHub Pages, Vercel, or
                      Cloudflare with strong Core Web Vitals.
                    </p>
                  </li>
                  <li className="border-t border-[var(--border-subtle)] pt-4">
                    <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                      Brand Identity & UI/UX Architecture
                    </h4>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      Typography, color systems, and page structure designed from scratch so your
                      business looks established rather than templated.
                    </p>
                  </li>
                  <li className="border-t border-[var(--border-subtle)] pt-4">
                    <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                      WordPress Modernization & Vibe Coding
                    </h4>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      Rapid AI-assisted iteration guided by senior code review, taking existing
                      WordPress sites or fresh ideas to production without technical debt.
                    </p>
                  </li>
                </ul>
              </div>

              {/* Pillar 2 */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 sm:p-8">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-signal-tint)] text-[var(--accent-signal)]">
                  <PhoneCall size={24} weight="duotone" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  AI Automations & Workflows
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  Practical voice, SMS, and CRM pipelines that respond in seconds and book real
                  appointments onto your calendar.
                </p>

                <ul className="mt-6 space-y-4">
                  <li className="flex gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <PhoneCall
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                        AI Voice Receptionist
                      </h4>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        Answers inbound calls 24/7, qualifies caller needs, answers common service
                        questions, and books appointments directly into your calendar.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <ChatTeardropText
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                        Missed-Call Text-Back
                      </h4>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        Sends an immediate, natural SMS whenever your team misses a call, keeping
                        the prospect engaged before they dial a competitor.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <GitBranch
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                        Custom Lead & CRM Workflows
                      </h4>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        Connects web forms, SMS threads, calendars, and CRMs so every inquiry is
                        logged, tagged, and followed up automatically.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* System Blueprints */}
        <section id="blueprints" className="border-b border-[var(--border-subtle)] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                How the web and automation layers fit together.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                Representative system architectures built for service businesses and lean teams.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {BLUEPRINT_CASES.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/40 p-6"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      {item.category}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm">
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">Bottleneck</p>
                        <p className="mt-0.5 leading-relaxed text-[var(--text-muted)]">
                          {item.problem}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">Architecture</p>
                        <p className="mt-0.5 leading-relaxed text-[var(--text-muted)]">
                          {item.architecture}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <p className="text-xs font-semibold text-[var(--accent-signal)]">
                      {item.result}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-white px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Project Brief */}
        <section id="contact" className="bg-[var(--bg-ink)] py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold text-blue-400">
                Project Intake
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to upgrade your site or automate missed calls?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Share what you are building and where leads are slipping today. You will get a
                direct technical breakdown covering scope, timeline, and the right stack for your
                budget.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle size={18} weight="fill" className="text-teal-400" aria-hidden="true" />
                  <span>Direct collaboration with an 18-year senior designer & developer</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle size={18} weight="fill" className="text-teal-400" aria-hidden="true" />
                  <span>Clean Next.js or WordPress code you own completely</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle size={18} weight="fill" className="text-teal-400" aria-hidden="true" />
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

      <footer className="border-t border-slate-800 bg-[var(--bg-ink)] py-8 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">DevOnCrocs</span>
            <span aria-hidden="true">/</span>
            <span>Brand Identity, UI/UX, Web & AI Automations (2008–Present)</span>
          </div>
          <p className="font-mono text-slate-400">
            Built with Next.js static export for GitHub Pages
          </p>
        </div>
      </footer>
    </div>
  );
}
