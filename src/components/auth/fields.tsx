"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export function TextField({ id, name, label, type = "text", autoComplete, error, defaultValue, placeholder, required = true }: { id: string; name: string; label: string; type?: string; autoComplete?: string; error?: string; defaultValue?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} name={name} type={type} autoComplete={autoComplete} defaultValue={defaultValue} placeholder={placeholder} required={required} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className="input" />
      {error && <p id={`${id}-err`} className="field-error">{error}</p>}
    </div>
  );
}

export function PasswordField({ id, name, label, autoComplete, error, meter, onValue }: { id: string; name: string; label: string; autoComplete: string; error?: string; meter?: boolean; onValue?: (v: string) => void }) {
  const [show, setShow] = useState(false);
  const [v, setV] = useState("");
  const checks = [v.length >= 10, /[a-z]/.test(v), /[A-Z]/.test(v), /[0-9]/.test(v), /[^A-Za-z0-9]/.test(v)];
  const score = checks.filter(Boolean).length;
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <div className="relative">
        <input id={id} name={name} type={show ? "text" : "password"} autoComplete={autoComplete} required value={v} onChange={(e) => { setV(e.target.value); onValue?.(e.target.value); }} aria-invalid={!!error} aria-describedby={[error && `${id}-err`, meter && `${id}-hint`].filter(Boolean).join(" ") || undefined} className="input pr-11" />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded text-muted hover:text-ink">
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {meter && (
        <div id={`${id}-hint`} className="mt-2">
          <div className="grid grid-cols-5 gap-1" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => <span key={i} className={cn("h-1 rounded-full", i < score ? (score < 3 ? "bg-loss" : score < 5 ? "bg-amber-400" : "bg-emerald") : "bg-line")} />)}
          </div>
          <p className="mt-1.5 text-xs text-muted">At least 10 characters with upper- and lower-case letters and a number.</p>
        </div>
      )}
      {error && <p id={`${id}-err`} className="field-error">{error}</p>}
    </div>
  );
}

export function FormAlert({ children, tone = "error" }: { children: React.ReactNode; tone?: "error" | "success" | "info" }) {
  return <div role={tone === "error" ? "alert" : "status"} className={cn("rounded-lg px-4 py-3 text-sm", tone === "error" && "bg-red-50 text-loss", tone === "success" && "bg-emerald-soft text-emerald-700", tone === "info" && "bg-surface text-muted")}>{children}</div>;
}
