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
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="brief-name"
            className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
          >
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
            className="min-h-[44px] w-full rounded-2xl border border-[var(--border-hairline)] bg-[#f9fbfb] px-4 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="brief-email"
            className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
          >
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
            className="min-h-[44px] w-full rounded-2xl border border-[var(--border-hairline)] bg-[#f9fbfb] px-4 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 block text-xs font-medium text-[var(--ink-secondary)]">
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
                className={`min-h-[44px] rounded-2xl border px-4 py-2.5 text-left text-xs font-medium transition-all sm:text-sm ${
                  isSelected
                    ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-white shadow-xs"
                    : "border-[var(--border-hairline)] bg-[#f9fbfb] text-[var(--ink-primary)] hover:bg-white"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <label
          htmlFor="brief-notes"
          className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
        >
          Current site or workflow bottleneck
        </label>
        <textarea
          id="brief-notes"
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Example: Our WordPress site is slow on mobile, and we miss 15+ inbound calls a week while on jobs."
          className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[#f9fbfb] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:bg-white focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-rose-600">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <PaperPlaneTilt size={16} weight="bold" aria-hidden="true" />
          Open email with brief
        </button>

        <button
          type="button"
          onClick={handleCopyBrief}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[#f9fbfb] px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-white"
        >
          {copied ? (
            <>
              <Check size={16} weight="bold" className="text-[var(--accent-signal)]" aria-hidden="true" />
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
