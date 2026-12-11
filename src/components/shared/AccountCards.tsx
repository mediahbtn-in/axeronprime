import Link from "next/link";
import { Check } from "lucide-react";
import { accountTypes, comparisonRows, specsApproved } from "@/content/accounts";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SampleNote } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function AccountCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {accountTypes.map((a, i) => (
        <Reveal key={a.id} delay={i * 90} className="h-full">
          <article
            id={a.id}
            className={cn(
              "card-hover relative flex h-full scroll-mt-28 flex-col rounded-2xl p-8",
              a.highlight ? "hero-bg text-white shadow-lift" : "bg-white ring-1 ring-line shadow-card",
            )}
          >
            {a.highlight && <span className="absolute right-6 top-6 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-light ring-1 ring-gold/40">For active traders</span>}
            <p className={cn("font-display text-sm font-bold tracking-[0.2em]", a.highlight ? "text-emerald" : "text-emerald-700")}>ACCOUNT {a.number}</p>
            <h3 className="mt-3 font-display text-3xl font-extrabold">{a.name}</h3>
            <p className={cn("mt-2", a.highlight ? "text-white/70" : "text-muted")}>{a.tagline}</p>
            <dl className={cn("mt-6 grid grid-cols-2 gap-4 border-y py-5", a.highlight ? "border-white/10" : "border-line")}>
              <div>
                <dt className={cn("text-xs", a.highlight ? "text-white/55" : "text-muted")}>Spreads</dt>
                <dd className="num mt-1 font-display text-lg font-bold">{a.specs["Spreads"]}</dd>
              </div>
              <div>
                <dt className={cn("text-xs", a.highlight ? "text-white/55" : "text-muted")}>Commission</dt>
                <dd className="num mt-1 font-display text-lg font-bold">{a.specs["Commission"]}</dd>
              </div>
            </dl>
            <ul className="mt-6 grid flex-1 content-start gap-3">
              {a.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", a.highlight ? "bg-emerald/20 text-emerald" : "bg-emerald-soft text-emerald-700")}>
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  <span className={a.highlight ? "text-white/85" : "text-ink"}>{f}</span>
                </li>
              ))}
            </ul>
            <Link href={a.cta.href} className={cn("mt-8", buttonClass(a.highlight ? "primary" : a.id === "demo" ? "secondary" : "dark", "lg", "w-full"))}>
              {a.cta.label}
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function AccountComparison() {
  return (
    <div id="compare" className="scroll-mt-28">
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line shadow-card">
        <div className="overflow-x-auto">
          <table className="data-table">
            <caption className="sr-only">Account comparison</caption>
            <thead className="bg-surface/60">
              <tr>
                <th scope="col" className="w-56">Specification</th>
                {accountTypes.map((a) => (
                  <th key={a.id} scope="col">{a.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row}>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-ink">{row}</th>
                  {accountTypes.map((a) => (
                    <td key={a.id} className="whitespace-normal text-muted">{a.specs[row]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {!specsApproved && (
        <SampleNote className="mt-4">
          Illustrative specifications shown for design purposes. Final account terms, fees and leverage limits will be published once approved and will depend on your jurisdiction and client classification.
        </SampleNote>
      )}
    </div>
  );
}
