"use client";

import { useState } from "react";
import { ArrowRight } from "./Icons";
import { capabilities } from "@/lib/content";

type Status = "idle" | "submitting" | "success";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // NOTE: No backend is wired yet. This simulates a submit so the UX is
    // complete. Connect to your form handler / CRM / email API here.
    setTimeout(() => setStatus("success"), 700);
  }

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-line bg-paper-soft p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-navy-950">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" width={24} height={24} aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-ink">
          Thanks — message received.
        </h2>
        <p className="mt-3 max-w-md text-ink-muted">
          We&apos;ll be in touch within one business day. In the meantime, feel
          free to explore our capabilities and recent thinking.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-paper-soft p-7 sm:p-9"
      aria-label="Contact form"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required>
          <input {...inputProps} id="name" name="name" type="text" autoComplete="name" required />
        </Field>
        <Field id="company" label="Company" required>
          <input {...inputProps} id="company" name="company" type="text" autoComplete="organization" required />
        </Field>
        <Field id="email" label="Work email" required>
          <input {...inputProps} id="email" name="email" type="email" autoComplete="email" required />
        </Field>
        <Field id="phone" label="Phone" hint="Optional">
          <input {...inputProps} id="phone" name="phone" type="tel" autoComplete="tel" />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="interest" label="What can we help with?" required>
          <select {...inputProps} id="interest" name="interest" required defaultValue="">
            <option value="" disabled>
              Select a capability
            </option>
            {capabilities.map((c) => (
              <option key={c.title} value={c.title}>
                {c.title}
              </option>
            ))}
            <option value="Other">Something else</option>
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field id="message" label="Tell us about your challenge" required>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/70 focus:border-teal-500 focus-visible:ring-2 focus-visible:ring-brand-500"
            placeholder="A few sentences on what you're trying to achieve and any timeline."
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-navy mt-7 w-full disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
        {status !== "submitting" && <ArrowRight />}
      </button>
      <p className="mt-4 text-xs text-ink-muted">
        By submitting, you agree to be contacted about your enquiry. We never
        share your details.
      </p>
    </form>
  );
}

const inputProps = {
  className:
    "h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/70 focus:border-teal-500 focus-visible:ring-2 focus-visible:ring-brand-500",
};

function Field({
  id,
  label,
  hint,
  required,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-center justify-between text-sm font-semibold text-ink"
      >
        <span>
          {label}
          {required && <span className="text-teal-600"> *</span>}
        </span>
        {hint && <span className="text-xs font-normal text-ink-muted">{hint}</span>}
      </label>
      {children}
    </div>
  );
}
