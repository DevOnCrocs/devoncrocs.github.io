const CLIENT_PLACEHOLDERS = [
  "Client Logo 01",
  "Client Logo 02",
  "Client Logo 03",
  "Client Logo 04",
  "Client Logo 05",
  "Client Logo 06",
];

/**
 * Infinite horizontal client logo carousel below the hero.
 * Replace CLIENT_PLACEHOLDERS with your actual client SVG marks or wordmarks.
 */
export function ClientLogoCarousel() {
  const items = [...CLIENT_PLACEHOLDERS, ...CLIENT_PLACEHOLDERS];

  return (
    <section
      aria-label="Client logos"
      className="border-y border-[var(--border-hairline)] bg-white/60 py-8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-5 text-center font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--ink-muted)]">
          TRUSTED BY FOUNDERS &amp; SERVICE TEAMS
        </p>

        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f6f8fa] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f6f8fa] to-transparent"
          />

          <div className="logo-marquee-track flex w-max items-center gap-10 hover:[animation-play-state:paused]">
            {items.map((label, idx) => (
              <div
                key={`${label}-${idx}`}
                aria-hidden={idx >= CLIENT_PLACEHOLDERS.length}
                className="flex h-10 shrink-0 items-center justify-center rounded-xl border border-dashed border-[var(--border-hairline)] bg-white/80 px-5 font-mono text-xs font-medium tracking-wide text-[var(--ink-muted)]"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
