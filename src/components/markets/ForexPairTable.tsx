"use client";

import { portal } from "@/content/portal";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { instruments } from "@/content/markets";
import type { MarketSnapshot } from "@/lib/market-types";
import { cn, formatPct, formatPrice } from "@/lib/utils";
import { MarketSourceBadge } from "./MarketSourceBadge";
import { useMarketData } from "./useMarketData";

const groups = [
  { id: "major", label: "Majors" },
  { id: "minor", label: "Minors" },
  { id: "exotic", label: "Exotics" },
] as const;

export function ForexPairTable({ initial }: { initial: MarketSnapshot }) {
  const { snap } = useMarketData(initial);
  const [g, setG] = useState<"major" | "minor" | "exotic">("major");
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    return instruments.filter((i) => i.category === "forex" && (t ? i.symbol.toLowerCase().includes(t) || i.name.toLowerCase().includes(t) : i.forexGroup === g));
  }, [g, q]);
  return (
    <div className="min-w-0">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Currency pair groups" className="inline-flex self-start rounded-full bg-surface p-1 ring-1 ring-line">
          {groups.map((x) => (
            <button key={x.id} role="tab" type="button" aria-selected={g === x.id && !q} onClick={() => { setG(x.id); setQ(""); }} className={cn("rounded-full px-5 py-2 text-sm font-semibold transition", g === x.id && !q ? "bg-white text-ink shadow-card" : "text-muted hover:text-ink")}>
              {x.label}
            </button>
          ))}
        </div>
        <label className="relative block sm:w-64">
          <span className="sr-only">Search currency pairs</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" className="input pl-9" placeholder="Search pairs" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <div className="overflow-hidden rounded-2xl ring-1 ring-line shadow-card">
        <div className="overflow-x-auto">
          <table className="data-table bg-white">
            <thead className="bg-surface/60">
              <tr>
                <th scope="col">Pair</th>
                <th scope="col" className="text-right"><span className="sm:hidden">Price</span><span className="hidden sm:inline">Bid</span></th>
                <th scope="col" className="hidden text-right sm:table-cell">Ask</th>
                <th scope="col" className="hidden text-right sm:table-cell">Typical spread*</th>
                <th scope="col" className="text-right"><span className="sm:hidden">Chg.</span><span className="hidden sm:inline">Daily change</span></th>
                <th scope="col" className="hidden text-right md:table-cell">Pip value (1 lot)</th>
                <th scope="col" className="hidden text-right sm:table-cell"><span className="sr-only">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((i) => {
                const qt = snap.quotes[i.slug];
                const up = (qt?.changePct ?? 0) >= 0;
                return (
                  <tr key={i.slug}>
                    <th scope="row" className="py-3 pl-3 pr-2 text-left sm:px-4 sm:py-4">
                      <Link href={`/markets/${i.slug}`} className="font-semibold text-ink hover:text-emerald-700">{i.symbol}</Link>
                      <span className="block max-w-[140px] truncate text-xs font-normal text-muted sm:max-w-none">{i.name}</span>
                    </th>
                    <td className="num text-right font-semibold">{formatPrice(qt?.bid ?? qt?.last, i.digits)}</td>
                    <td className="num hidden text-right font-semibold sm:table-cell">{qt?.ask != null ? formatPrice(qt.ask, i.digits) : "—"}</td>
                    <td className="num hidden text-right text-muted sm:table-cell">{i.typicalSpread} pips</td>
                    <td className={cn("num text-right font-semibold", up ? "text-emerald-700" : "text-loss")}>{formatPct(qt?.changePct)}</td>
                    <td className="num hidden text-right text-muted md:table-cell">{(i.pipSize * i.contractSize).toLocaleString("en-US")} {i.quote}</td>
                    <td className="hidden text-right sm:table-cell"><Link href={portal.signupUrl} className="rounded-lg bg-emerald px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-600">Trade</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <MarketSourceBadge snapshot={snap} className="mt-4" />
      <p className="mt-2 text-xs text-muted">*Illustrative typical Standard-account spreads; spreads are variable.</p>
    </div>
  );
}
