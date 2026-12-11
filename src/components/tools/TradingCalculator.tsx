"use client";
import { useEffect, useMemo, useState } from "react";
import { getInstrument } from "@/content/markets";
import { mid, profitLoss, usdTable, type QuoteLike } from "@/lib/fx";
import type { MarketSnapshot } from "@/lib/market-types";
import { cn, formatMoney } from "@/lib/utils";
import { CurrencySelect, Field, InstrumentSelect, NumberInput, ResultCard, num } from "./fields";
import { RatesNote } from "./RatesNote";

export function TradingCalculator({ quotes, source }: { quotes: Record<string, QuoteLike>; source: MarketSnapshot["source"] }) {
  const [slug, setSlug] = useState("eur-usd");
  const [dir, setDir] = useState<"buy" | "sell">("buy");
  const inst = getInstrument(slug)!;
  const ref = mid(quotes[slug]) ?? inst.sample.bid;
  const [entry, setEntry] = useState(ref.toFixed(inst.digits));
  const [exit, setExit] = useState((ref + inst.pipSize * 50).toFixed(inst.digits));
  const [lots, setLots] = useState("1");
  const [ccy, setCcy] = useState("USD");
  useEffect(() => {
    setEntry(ref.toFixed(inst.digits));
    setExit((ref + inst.pipSize * 50).toFixed(inst.digits));
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps
  const usd = useMemo(() => usdTable(quotes), [quotes]);
  const r = profitLoss(inst, dir, num(entry), num(exit), num(lots), ccy, usd);
  const positive = (r.pl ?? 0) >= 0;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <form className="card grid gap-5 p-7" onSubmit={(e) => e.preventDefault()}>
        <Field label="Instrument" htmlFor="tc-inst"><InstrumentSelect id="tc-inst" value={slug} onChange={setSlug} /></Field>
        <fieldset>
          <legend className="label">Direction</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["buy", "sell"] as const).map((d) => (
              <button key={d} type="button" aria-pressed={dir === d} onClick={() => setDir(d)} className={cn("rounded-lg py-2.5 font-semibold uppercase ring-1 transition", dir === d ? (d === "buy" ? "bg-emerald text-white ring-emerald" : "bg-loss text-white ring-loss") : "ring-line hover:bg-surface")}>{d}</button>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Open price" htmlFor="tc-entry"><NumberInput id="tc-entry" value={entry} onChange={setEntry} /></Field>
          <Field label="Close price" htmlFor="tc-exit"><NumberInput id="tc-exit" value={exit} onChange={setExit} /></Field>
          <Field label="Position size" htmlFor="tc-lots"><NumberInput id="tc-lots" value={lots} onChange={setLots} step="0.01" suffix="lots" /></Field>
          <Field label="Account currency" htmlFor="tc-ccy"><CurrencySelect id="tc-ccy" value={ccy} onChange={setCcy} /></Field>
        </div>
      </form>
      <ResultCard
        items={[
          { label: positive ? "Estimated profit" : "Estimated loss", value: r.pl == null ? "—" : formatMoney(r.pl, ccy), big: true },
          { label: inst.category === "forex" ? "Pips" : "Points", value: r.pips.toFixed(1) },
        ]}
        note={<><RatesNote source={source} /> Excludes spread, commission and swap costs.</>}
      />
    </div>
  );
}
