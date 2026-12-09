import {
  PhoneCall,
  ChatTeardropText,
  GitBranch,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { AutomationWorkbench } from "@/components/AutomationWorkbench";
import { Footer } from "@/components/Footer";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";
import { BLUEPRINT_CASES, TIMELINE_ERAS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-[var(--border-hairline)] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-medium tracking-[-0.03em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
              Eighteen years of craft,{" "}
              <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                automated to never miss.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Started in brand identity in 2008, evolved through UI/UX systems and custom WordPress,
              and now shipping Next.js websites with AI-assisted engineering paired with 24/7 AI
              Voice Receptionists and Missed-Call Text-Back.
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Start a project brief
              </a>
            </div>
          </div>
        </section>

        {/* 2008 - Present Chronological Ledger */}
        <section id="experience" className="border-b border-[var(--border-hairline)] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
                Built on eighteen years, not overnight prompts.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                AI-assisted coding moves fast, but speed without visual hierarchy, UX structure, and
                clean architecture produces brittle websites. Each stage since 2008 feeds directly
                into what ships today.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {TIMELINE_ERAS.map((era) => (
                <article
                  key={era.period}
                  className="grid gap-4 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-8"
                >
                  <div className="sm:col-span-3">
                    <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                      {era.period}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="text-base font-medium text-[var(--ink-primary)]">{era.role}</h3>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {era.summary}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
                      {era.deliverables.join(" / ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities + Interactive Automation Workbench */}
        <section id="services" className="border-b border-[var(--border-hairline)] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
                Two disciplines, one unified system.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                Your website wins attention and trust. Your AI automations make sure no call,
                form submission, or follow-up slips through the cracks.
              </p>
            </div>

            <div className="mt-10 grid gap-10 border-t border-[var(--border-hairline)] pt-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <h3 className="text-lg font-medium text-[var(--ink-primary)]">
                  Web Design &amp; Engineering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Conversion-focused websites built with brand clarity, accessible UI, and clean
                  front-end performance.
                </p>

                <ul className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                  <li className="py-4">
                    <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                      Next.js &amp; Static Edge Builds
                    </h4>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      Fast React applications exported cleanly for GitHub Pages, Vercel, or
                      Cloudflare with strong Core Web Vitals.
                    </p>
                  </li>
                  <li className="py-4">
                    <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                      Brand Identity &amp; UI/UX Architecture
                    </h4>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      Typography, color systems, and page structure designed from scratch so your
                      business looks established rather than templated.
                    </p>
                  </li>
                  <li className="py-4">
                    <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                      WordPress Modernization &amp; Vibe Coding
                    </h4>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      Rapid AI-assisted iteration guided by senior code review, taking existing
                      WordPress sites or fresh ideas to production without technical debt.
                    </p>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-[var(--ink-primary)]">
                  AI Automations &amp; Workflows
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Practical voice, SMS, and CRM pipelines that respond in seconds and book real
                  appointments onto your calendar.
                </p>

                <ul className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                  <li className="flex gap-3 py-4">
                    <PhoneCall
                      size={18}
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
                  <li className="flex gap-3 py-4">
                    <ChatTeardropText
                      size={18}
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
                  <li className="flex gap-3 py-4">
                    <GitBranch
                      size={18}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-medium text-[var(--ink-primary)]">
                        Custom Lead &amp; CRM Workflows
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

            <div className="mt-12">
              <AutomationWorkbench />
            </div>
          </div>
        </section>

        {/* System Blueprints Editorial Index */}
        <section id="blueprints" className="border-b border-[var(--border-hairline)] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
                Representative architectures for real operations.
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {BLUEPRINT_CASES.map((item) => (
                <article
                  key={item.title}
                  className="grid gap-6 py-7 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-5">
                    <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 text-lg font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-mono text-xs text-[var(--ink-muted)]">
                      {item.stack.join(" / ")}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-sm lg:col-span-7">
                    <p className="leading-relaxed text-[var(--ink-secondary)]">
                      <span className="font-medium text-[var(--ink-primary)]">Bottleneck: </span>
                      {item.problem}
                    </p>
                    <p className="leading-relaxed text-[var(--ink-secondary)]">
                      <span className="font-medium text-[var(--ink-primary)]">Architecture: </span>
                      {item.architecture}
                    </p>
                    <p className="font-medium text-[var(--accent-signal)]">{item.result}</p>
                  </div>
                </article>
              ))}
            </div>

            <blockquote className="mt-12 border-l-2 border-[var(--ink-primary)] pl-5">
              <p className="max-w-2xl text-lg font-medium tracking-tight text-[var(--ink-primary)] sm:text-xl">
                &ldquo;Good automation feels invisible to the customer, and unmistakable on your
                calendar.&rdquo;
              </p>
            </blockquote>
          </div>
        </section>

        {/* Contact / Project Brief */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
                Ready to ship the next version?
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

      <Footer />
    </div>
  );
}
