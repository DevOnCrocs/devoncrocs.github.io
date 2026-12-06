"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, PaperPlaneTilt } from "@phosphor-icons/react";

const PROJECT_SCOPES = [
  "Website Redesign (Next.js / WordPress)",
  "AI Voice Receptionist",
  "Missed-Call Text-Back",
  "Full Web + AI Automation System",
] as const;

export function ProjectBriefForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState<string>(PROJECT_SCOPES[3]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function buildBriefText() {
    return [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Focus: ${scope}`,
      `Project Notes: ${notes.trim() || "Looking to discuss scope and timeline."}`,
    ].join("\n");
  }

  function validateForm() {
    if (!name.trim()) {
      setError("Please enter your name.");
      return false;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return false;
    }
    setError(null);
    return true;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateForm()) return;

    const subject = encodeURIComponent(`Project Inquiry: ${scope} (${name.trim()})`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:hello@devoncrocs.com?subject=${subject}&body=${body}`;
  }

  async function handleCopyBrief() {
    if (!validateForm()) return;
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Could not access clipboard. Use the Send via Email button instead.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5 sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="brief-name" className="mb-1.5 block text-sm font-medium text-slate-200">
            Your name
          </label>
          <input
            id="brief-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="brief-email" className="mb-1.5 block text-sm font-medium text-slate-200">
            Work email
          </label>
          <input
            id="brief-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <fieldset className="mt-4">
        <legend className="mb-2 block text-sm font-medium text-slate-200">
          What are we building?
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {PROJECT_SCOPES.map((option) => {
            const isSelected = scope === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setScope(option)}
                className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${
                  isSelected
                    ? "border-blue-500 bg-blue-600/20 text-white"
                    : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4">
        <label htmlFor="brief-notes" className="mb-1.5 block text-sm font-medium text-slate-200">
          Current site or workflow bottleneck
        </label>
        <textarea
          id="brief-notes"
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Example: Our WordPress site is slow on mobile, and we miss 15+ inbound calls a week while on jobs."
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-rose-400">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          <PaperPlaneTilt size={16} weight="bold" aria-hidden="true" />
          Open email with brief
        </button>

        <button
          type="button"
          onClick={handleCopyBrief}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-700"
        >
          {copied ? (
            <>
              <Check size={16} weight="bold" className="text-teal-400" aria-hidden="true" />
              Brief copied
            </>
          ) : (
            <>
              <Copy size={16} weight="bold" aria-hidden="true" />
              Copy brief
            </>
          )}
        </button>
      </div>
    </form>
  );
}
