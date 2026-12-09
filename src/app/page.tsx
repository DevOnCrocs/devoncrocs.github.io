import { CheckCircle, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { AutomationWorkbench } from "@/components/AutomationWorkbench";
import { CaseShowcase } from "@/components/CaseShowcase";
import { HeroMotion } from "@/components/HeroMotion";
import { Footer } from "@/components/Footer";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";
import { SERVICE_OFFERS, TIMELINE_ERAS } from "@/data/portfolio";

const HERO_STATEMENT = ["One-man", "studio.", "Eighteen", "years", "of", "craft,"];
const HERO_TAIL = ["automated", "to", "never", "miss."];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <HeroMotion>
        <main className="flex-1">
          {/* Hero — Solo Principal Portfolio + Live System Stage */}
          <section className="border-b border-[var(--border-hairline)] py-14 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-6">
                <p
                  data-hero-fade
                  className="font-mono text-xs font-medium tracking-wide text-[var(--ink-muted)]"
                >
                  SOLO DESIGNER &amp; AI-FORWARD DEVELOPER / 2008–PRESENT
                </p>

                <h1
                  aria-label="One-man studio. Eighteen years of craft, automated to never miss."
                  className="mt-4 text-4xl font-medium tracking-[-0.03em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]"
                >
                  <span aria-hidden="true" className="inline">
                    {HERO_STATEMENT.map((word, idx) => (
                      <span key={idx} data-hero-word className="mr-[0.26em] inline-block">
                        {word}
                      </span>
                    ))}
                    <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                      {HERO_TAIL.map((word, idx) => (
                        <span key={idx} data-hero-word className="mr-[0.22em] inline-block">
                          {word}
                        </span>
                      ))}
                    </span>
                  </span>
                </h1>

                <p
                  data-hero-fade
                  className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
                >
                  Started in brand identity in 2008, evolved through UI/UX systems and custom
                  WordPress, and now shipping Next.js websites with AI-assisted engineering paired
                  with 24/7 AI Voice Receptionists and Missed-Call Text-Back.
                </p>

                <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                  >
                    Book a build sprint
                  </a>
                  <a
                    href="#work"
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-3 text-sm font-medium text-[var(--ink-primary)] underline-offset-4 hover:underline"
                  >
                    <span>Explore selected work</span>
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                </div>

                <dl
                  data-hero-fade
                  className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--border-hairline)] pt-6"
                >
                  <div>
                    <dt className="text-xs text-[var(--ink-muted)]">Direct Principal</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[var(--ink-primary)]">
                      Zero handoffs
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--ink-muted)]">Experience</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[var(--ink-primary)]">
                      2008–Present
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--ink-muted)]">Core Stack</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[var(--ink-primary)]">
                      Next.js + AI Ops
                    </dd>
                  </div>
                </dl>
              </div>

              <div data-hero-fade className="lg:col-span-6">
                <AutomationWorkbench />
              </div>
            </div>
          </section>

          {/* Selected Work / Portfolio Monograph */}
          <section
            id="work"
            data-reveal-section
            className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                    SELECTED SYSTEMS
                  </p>
                  <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                    Representative architectures built to convert and capture.
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-[var(--ink-secondary)]">
                  Select any engagement below to inspect the bottleneck, stack, and operational
                  deliverables.
                </p>
              </div>

              <CaseShowcase />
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

          {/* 2008 - Present Chronological Ledger */}
          <section
            id="experience"
            data-reveal-section
            className="border-b border-[var(--border-hairline)] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                  THE 2008–PRESENT PATH
                </p>
                <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                  Built on eighteen years, not overnight prompts.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  AI-assisted coding moves fast, but speed without visual hierarchy, UX structure,
                  and clean architecture produces brittle websites. Each stage since 2008 feeds
                  directly into what ships today.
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
                      <h3 className="text-base font-medium text-[var(--ink-primary)]">
                        {era.role}
                      </h3>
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
