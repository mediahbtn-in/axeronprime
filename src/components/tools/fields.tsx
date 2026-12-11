"use client";
import type { ReactNode } from "react";
import { instruments } from "@/content/markets";
import { ACCOUNT_CURRENCIES } from "@/lib/fx";

export function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function NumberInput({ id, value, onChange, step = "any", min = 0, suffix }: { id: string; value: string; onChange: (v: string) => void; step?: string; min?: number; suffix?: string }) {
  return (
    <div className="relative">
      <input id={id} type="number" inputMode="decimal" step={step} min={min} value={value} onChange={(e) => onChange(e.target.value)} className="input num pr-14" />
      {suffix && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted">{suffix}</span>}
    </div>
  );
}

export function InstrumentSelect({ id, value, onChange, filter }: { id: string; value: string; onChange: (v: string) => void; filter?: (c: string) => boolean }) {
  const list = instruments.filter((i) => (filter ? filter(i.category) : true));
  const groups = Array.from(new Set(list.map((i) => i.category)));
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="input">
      {groups.map((g) => (
        <optgroup key={g} label={g[0].toUpperCase() + g.slice(1)}>
          {list.filter((i) => i.category === g).map((i) => <option key={i.slug} value={i.slug}>{i.symbol} — {i.name}</option>)}
        </optgroup>
      ))}
    </select>
  );
}

export function CurrencySelect({ id, value, onChange, options = ACCOUNT_CURRENCIES as unknown as string[] }: { id: string; value: string; onChange: (v: string) => void; options?: string[] }) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="input">
      {options.map((c) => <option key={c} value={c}>{c}</option>)}
    </select>
  );
}

export function ResultCard({ items, note }: { items: { label: string; value: string; big?: boolean }[]; note?: ReactNode }) {
  return (
    <div className="hero-bg relative overflow-hidden rounded-2xl p-7 text-white" aria-live="polite">
      <div className="grid-overlay absolute inset-0" aria-hidden />
      <div className="relative grid gap-5">
        {items.map((it) => (
          <div key={it.label}>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/55">{it.label}</p>
            <p className={`num mt-1 font-display font-extrabold ${it.big ? "text-4xl text-emerald" : "text-xl"}`}>{it.value}</p>
          </div>
        ))}
        {note && <div className="border-t border-white/10 pt-4 text-xs leading-relaxed text-white/55">{note}</div>}
      </div>
    </div>
  );
}

export const num = (s: string) => {
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
};
