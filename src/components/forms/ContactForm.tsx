"use client";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactSchema, flattenErrors, type FieldErrors } from "@/lib/validation";

const topics = [
  ["general", "General enquiry"],
  ["accounts", "Accounts & registration"],
  ["platforms", "Trading platforms"],
  ["funding", "Deposits & withdrawals"],
  ["verification", "Identity verification"],
  ["technical", "Technical support"],
  ["complaints", "Complaints"],
  ["partnerships", "Partnerships"],
] as const;

export function ContactForm({ defaultTopic = "general", compact }: { defaultTopic?: string; compact?: boolean }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [ref, setRef] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(flattenErrors(parsed.error));
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const j = await r.json();
      if (!r.ok || !j.ok) {
        if (j.fieldErrors) setErrors(j.fieldErrors);
        setMessage(j.error ?? "Please check the form and try again.");
        setStatus("error");
        return;
      }
      setRef(j.reference);
      setStatus("sent");
    } catch {
      setMessage("Network error. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-emerald-soft p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden />
        <h3 className="mt-4 font-display text-xl font-bold text-ink">Message received</h3>
        <p className="mt-2 text-muted">Thank you. Your reference is <strong className="num text-ink">{ref}</strong>. Our team aims to respond within one business day.</p>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <p id={`${k}-err`} className="field-error">{errors[k]}</p> : null);
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className={compact ? "grid gap-5" : "grid gap-5 sm:grid-cols-2"}>
        <div>
          <label htmlFor="c-name" className="label">Full name</label>
          <input id="c-name" name="name" autoComplete="name" className="input" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="c-email" className="label">Email address</label>
          <input id="c-email" name="email" type="email" autoComplete="email" className="input" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="c-topic" className="label">Topic</label>
        <select id="c-topic" name="topic" defaultValue={defaultTopic} className="input">
          {topics.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className="label">Message</label>
        <textarea id="c-msg" name="message" rows={5} className="input" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} placeholder="How can we help? Please don't include passwords or card numbers." />
        {err("message")}
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-loss" role="alert">{message}</p>}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-muted">We process your data in line with our <a href="/legal/privacy" className="underline">Privacy Policy</a>.</p>
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />} Send message
        </Button>
      </div>
    </form>
  );
}
