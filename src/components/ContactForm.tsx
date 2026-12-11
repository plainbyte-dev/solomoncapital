"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { PREFILL_EVENT } from "./RemittanceCalculator";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "company", label: "Company (optional)", type: "text", autoComplete: "organization", optional: true },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [subject, setSubject] = useState("");

  // The remittance calculator can hand over a ready-made subject line.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const next = (e as CustomEvent<{ subject: string }>).detail?.subject;
      if (!next) return;
      setStatus({ kind: "idle" });
      setSubject(next);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again later.");
      form.reset();
      setSubject("");
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-center border-t-2 border-navy pt-10">
        <span className="grid size-12 place-items-center bg-navy text-white">
          <Check aria-hidden className="size-5" />
        </span>
        <h3 className="mt-8 font-display text-2xl font-semibold text-navy">Thank you for your inquiry.</h3>
        <p className="mt-3 max-w-md leading-relaxed text-slate">
          Your message has been received. A member of our team will respond as soon as possible.
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn-ghost mt-8 self-start">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative border-t-2 border-navy pt-4" aria-describedby="form-note">
      <div className="grid gap-x-8 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className="pt-6">
            <label htmlFor={f.name} className="text-[0.7rem] font-semibold tracking-[0.18em] text-slate uppercase">
              {f.label}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              required={!("optional" in f)}
              maxLength={f.name === "subject" ? 160 : 120}
              {...(f.name === "subject" ? { value: subject, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setSubject(e.target.value) } : {})}
              className="field"
            />
          </div>
        ))}
        <div className="pt-6 sm:col-span-2">
          <label htmlFor="message" className="text-[0.7rem] font-semibold tracking-[0.18em] text-slate uppercase">
            Message
          </label>
          <textarea id="message" name="message" required rows={5} maxLength={4000} className="field resize-none" />
        </div>
        {/* Honeypot: hidden from people, tempting to bots */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-sm text-xs leading-relaxed text-slate">
          Please do not include account numbers, passwords or other sensitive financial details in this form.
        </p>
        <button type="submit" disabled={status.kind === "sending"} className="btn-accent group shrink-0 disabled:opacity-70">
          {status.kind === "sending" ? (
            <>
              Sending <Loader2 aria-hidden className="size-4 animate-spin" />
            </>
          ) : (
            <>
              Send Inquiry
              <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>

      <p aria-live="polite" className="mt-6 min-h-6 text-sm text-red">
        {status.kind === "error" ? status.message : ""}
      </p>
    </form>
  );
}
