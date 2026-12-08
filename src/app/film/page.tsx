import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { FlyOverFilm } from "@/components/FlyOverFilm";

export default function FilmPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
              Back to landing page
            </Link>
            <h1 className="mt-1 text-2xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              14.5s Studio Fly-Over{" "}
              <span className="font-serif italic font-normal text-[var(--ink-muted)]">
                deterministic preview.
              </span>
            </h1>
          </div>
        </div>

        <FlyOverFilm />
      </main>
    </div>
  );
}
