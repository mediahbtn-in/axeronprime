"use client";
import { useMemo, useState } from "react";
import { getInstrument } from "@/content/markets";
import { pipValue, usdTable, type QuoteLike } from "@/lib/fx";
import type { MarketSnapshot } from "@/lib/market-types";
import { formatMoney } from "@/lib/utils";
import { CurrencySelect, Field, InstrumentSelect, NumberInput, ResultCard, num } from "./fields";
import { RatesNote } from "./RatesNote";

export function PipCalculator({ quotes, source }: { quotes: Record<string, QuoteLike>; source: MarketSnapshot["source"] }) {
  const [slug, setSlug] = useState("eur-usd");
  const [ccy, setCcy] = useState("USD");
  const [lots, setLots] = useState("1");
  const usd = useMemo(() => usdTable(quotes), [quotes]);
  const inst = getInstrument(slug)!;
  const v = pipValue(inst, num(lots), ccy, usd);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <form className="card grid gap-5 p-7" onSubmit={(e) => e.preventDefault()}>
        <Field label="Currency pair / instrument" htmlFor="pc-inst"><InstrumentSelect id="pc-inst" value={slug} onChange={setSlug} filter={(c) => c === "forex" || c === "commodities"} /></Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Account currency" htmlFor="pc-ccy"><CurrencySelect id="pc-ccy" value={ccy} onChange={setCcy} /></Field>
          <Field label="Lot size" htmlFor="pc-lots" hint="1 standard lot = 100,000 units (FX)"><NumberInput id="pc-lots" value={lots} onChange={setLots} step="0.01" suffix="lots" /></Field>
        </div>
        <div className="flex flex-wrap gap-2">
          {[["Standard", "1"], ["Mini", "0.1"], ["Micro", "0.01"]].map(([l, v2]) => (
            <button key={l} type="button" onClick={() => setLots(v2)} className="rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ring-line hover:bg-surface">{l} ({v2})</button>
          ))}
        </div>
        <p className="text-sm text-muted">Pip size for {inst.symbol}: <span className="num font-semibold text-ink">{inst.pipSize}</span> · Contract: {inst.contractSize.toLocaleString()} {inst.contractUnit}</p>
      </form>
      <ResultCard
        items={[
          { label: `Pip value (${ccy})`, value: v == null ? "—" : formatMoney(v, ccy, ccy === "JPY" ? 0 : 2), big: true },
          { label: "Per 10 pips", value: v == null ? "—" : formatMoney(v * 10, ccy, ccy === "JPY" ? 0 : 2) },
        ]}
        note={<RatesNote source={source} />}
      />
    </div>
  );
}
