"use client";

import { portal } from "@/content/portal";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDownRight, ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { categoryLabels, instruments, type Instrument, type MarketCategory } from "@/content/markets";
import type { MarketSnapshot, Quote } from "@/lib/market-types";
import { cn, formatPct, formatPrice } from "@/lib/utils";
import { MarketSourceBadge } from "./MarketSourceBadge";
import { useMarketData } from "./useMarketData";

type Props = {
  initial: MarketSnapshot;
  variant?: "overview" | "full";
  slugs?: string[];
  defaultCategory?: MarketCategory | "all";
  categories?: (MarketCategory | "all")[];
  syncUrl?: boolean;
  limitPerCategory?: number;
};

const ALL_CATS: (MarketCategory | "all")[] = ["forex", "commodities", "indices", "shares", "crypto"];

function spreadOf(inst: Instrument, q?: Quote) {
  if (q?.bid != null && q?.ask != null) return { value: (q.ask - q.bid) / inst.pipSize, typical: false };
  return { value: inst.typicalSpread, typical: true };
}

export function MarketTable({ initial, variant = "overview", slugs, defaultCategory = "forex", categories = ALL_CATS, syncUrl, limitPerCategory }: Props) {
  const { snap, prev, error } = useMarketData(initial);
  const router = useRouter();
  const params = useSearchParams();
  const urlCat = syncUrl ? (params.get("category") as MarketCategory | null) : null;
  const [cat, setCat] = useState<MarketCategory | "all">(urlCat && categories.includes(urlCat) ? urlCat : defaultCategory);
  const [q, setQ] = useState("");
  const [showSpecs, setShowSpecs] = useState(variant === "full");

  const pool = useMemo(() => (slugs ? instruments.filter((i) => slugs.includes(i.slug)) : instruments), [slugs]);

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = pool.filter((i) => (term ? true : cat === "all" || i.category === cat));
    if (term) list = list.filter((i) => i.symbol.toLowerCase().includes(term) || i.name.toLowerCase().includes(term) || i.slug.includes(term.replace(/\//g, "-")));
    if (limitPerCategory && !term) list = list.slice(0, limitPerCategory);
    return list;
  }, [pool, cat, q, limitPerCategory]);

  const selectCat = (c: MarketCategory | "all") => {
    setCat(c);
    setQ("");
    if (syncUrl) {
      const sp = new URLSearchParams(params.toString());
      if (c === "all") sp.delete("category");
      else sp.set("category", c);
      router.replace(`?${sp.toString()}`, { scroll: false });
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Market categories" className="-mx-1 flex gap-1 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              type="button"
              aria-selected={cat === c && !q}
              onClick={() => selectCat(c)}
              className={cn(
                "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all",
                cat === c && !q ? "bg-navy text-white shadow-card" : "text-muted hover:bg-surface hover:text-ink",
              )}
            >
              {c === "all" ? "All markets" : categoryLabels[c]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <label className="relative block w-full lg:w-72">
            <span className="sr-only">Search instruments</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search e.g. EUR/USD, Gold, NAS100" className="input pl-9" />
          </label>
          {variant === "full" && (
            <button type="button" onClick={() => setShowSpecs((v) => !v)} aria-pressed={showSpecs} className={cn("hidden items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ring-1 transition md:inline-flex", showSpecs ? "bg-navy text-white ring-navy" : "text-ink ring-line hover:ring-navy/30")}>
              <SlidersHorizontal className="h-4 w-4" aria-hidden /> Specs
            </button>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line shadow-card">
        <div className="overflow-x-auto">
          <table className="data-table">
            <caption className="sr-only">Market prices — {snap.source === "sample" ? "sample data, not live prices" : `${snap.source} prices from ${snap.provider}`}</caption>
            <thead className="bg-surface/60">
              <tr>
                <th scope="col">Instrument</th>
                <th scope="col" className="text-right"><span className="sm:hidden">Price</span><span className="hidden sm:inline">Bid</span></th>
                <th scope="col" className="hidden text-right sm:table-cell">Ask</th>
                <th scope="col" className="hidden text-right sm:table-cell">Spread</th>
                <th scope="col" className="text-right"><span className="sm:hidden">Chg.</span><span className="hidden sm:inline">Daily change</span></th>
                {showSpecs && (
                  <>
                    <th scope="col" className="text-right">Min. trade</th>
                    <th scope="col" className="text-right">Max. leverage*</th>
                    <th scope="col" className="hidden xl:table-cell">Trading hours (UTC)</th>
                  </>
                )}
                <th scope="col" className="hidden text-right sm:table-cell">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((inst) => {
                const qt = snap.quotes[inst.slug];
                const before = prev.quotes[inst.slug];
                const ref = qt?.bid ?? qt?.last;
                const prevRef = before?.bid ?? before?.last;
                const flash = snap.source !== "sample" && ref != null && prevRef != null && ref !== prevRef ? (ref > prevRef ? "flash-up" : "flash-down") : "";
                const sp = spreadOf(inst, qt);
                const up = (qt?.changePct ?? 0) >= 0;
                return (
                  <tr key={inst.slug}>
                    <th scope="row" className="whitespace-nowrap py-3 pl-4 pr-2 text-left font-normal sm:px-4 sm:py-4">
                      <Link href={`/markets/${inst.slug}`} className="group flex items-center gap-3">
                        <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-full sm:grid bg-surface text-[10px] font-bold text-navy ring-1 ring-line">{inst.base.slice(0, 3)}</span>
                        <span>
                          <span className="block font-semibold text-ink group-hover:text-emerald-700">{inst.symbol}</span>
                          <span className="block max-w-[140px] truncate text-xs text-muted sm:max-w-none">{inst.name}</span>
                        </span>
                      </Link>
                    </th>
                    {qt?.bid != null ? (
                      <>
                        <td key={`b${qt.bid}`} className={cn("num text-right font-semibold text-ink", flash)}>{formatPrice(qt.bid, inst.digits)}</td>
                        <td key={`a${qt.ask}`} className={cn("num hidden text-right font-semibold text-ink sm:table-cell", flash)}>{formatPrice(qt.ask, inst.digits)}</td>
                      </>
                    ) : (
                      <>
                        <td key={`l${qt?.last}`} className={cn("num text-right font-semibold text-ink", flash)}>
                          {qt?.last != null ? <>{formatPrice(qt.last, inst.digits)} <span className="text-xs font-normal text-muted">last</span></> : <span className="text-muted">Unavailable</span>}
                        </td>
                        <td className="hidden text-right text-muted sm:table-cell">—</td>
                      </>
                    )}
                    <td className="num hidden text-right text-muted sm:table-cell">
                      {sp.value.toFixed(1)}
                      {sp.typical && <span className="ml-1 text-[11px]">typ.</span>}
                    </td>
                    <td className="text-right">
                      {qt?.changePct != null ? (
                        <span className={cn("num inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-bold", up ? "bg-emerald-soft text-emerald-700" : "bg-red-50 text-loss")}>
                          {up ? <ArrowUpRight className="hidden h-3.5 w-3.5 sm:block" aria-hidden /> : <ArrowDownRight className="hidden h-3.5 w-3.5 sm:block" aria-hidden />}
                          {formatPct(qt.changePct)}
                        </span>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    {showSpecs && (
                      <>
                        <td className="num text-right text-muted">{inst.minTrade} lot</td>
                        <td className="num text-right text-muted">1:{Math.round(1 / inst.marginRate)}</td>
                        <td className="hidden max-w-[220px] truncate text-muted xl:table-cell" title={inst.hours}>{inst.hours}</td>
                      </>
                    )}
                    <td className="hidden text-right sm:table-cell">
                      <span className="inline-flex gap-2">
                        <Link href={`/markets/${inst.slug}`} className="hidden rounded-lg px-3 py-1.5 text-sm font-semibold text-navy ring-1 ring-line transition hover:ring-navy/40 sm:inline-block">
                          Details
                        </Link>
                        <Link href={portal.signupUrl} className="rounded-lg bg-emerald px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-emerald-600">
                          Trade
                        </Link>
                      </span>
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={showSpecs ? 9 : 6} className="py-12 text-center text-muted">
                    No instruments match “{q}”. Try a symbol such as EUR/USD or a name such as Gold.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 grid gap-2">
        <MarketSourceBadge snapshot={snap} />
        {error && <p className="text-xs text-loss">{error}</p>}
        <p className="text-xs text-muted">
          Spreads marked “typ.” are illustrative typical Standard-account spreads. {showSpecs && "*Maximum leverage shown is illustrative for retail clients and depends on jurisdiction and client classification. "}Prices are indicative and not executable.
        </p>
      </div>
    </div>
  );
}
