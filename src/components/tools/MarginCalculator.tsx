"use client";
import { useEffect, useMemo, useState } from "react";
import { getInstrument } from "@/content/markets";
import { marginRequired, mid, usdTable, type QuoteLike } from "@/lib/fx";
import type { MarketSnapshot } from "@/lib/market-types";
import { formatMoney } from "@/lib/utils";
import { CurrencySelect, Field, InstrumentSelect, NumberInput, ResultCard, num } from "./fields";
import { RatesNote } from "./RatesNote";

const LEVERAGES = [2, 5, 10, 20, 30, 50, 100, 200, 500];

export function MarginCalculator({ quotes, source }: { quotes: Record<string, QuoteLike>; source: MarketSnapshot["source"] }) {
  const [slug, setSlug] = useState("eur-usd");
  const [lots, setLots] = useState("1");
  const [lev, setLev] = useState("30");
  const [ccy, setCcy] = useState("USD");
  const inst = getInstrument(slug)!;
  const ref = mid(quotes[slug]) ?? (inst.sample.bid + inst.sample.ask) / 2;
  const [price, setPrice] = useState(String(ref));
  useEffect(() => {
    setPrice(ref.toFixed(inst.digits));
    setLev(String(Math.round(1 / inst.marginRate)));
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps
  const usd = useMemo(() => usdTable(quotes), [quotes]);
  const r = marginRequired(inst, num(lots), num(price), Math.max(1, num(lev)), ccy, usd);
  const maxLev = Math.round(1 / inst.marginRate);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <form className="card grid gap-5 p-7" onSubmit={(e) => e.preventDefault()}>
        <Field label="Instrument" htmlFor="mc-inst"><InstrumentSelect id="mc-inst" value={slug} onChange={setSlug} /></Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Position size" htmlFor="mc-lots" hint={`1 lot = ${inst.contractSize.toLocaleString()} ${inst.contractUnit}`}><NumberInput id="mc-lots" value={lots} onChange={setLots} step="0.01" suffix="lots" /></Field>
          <Field label="Leverage" htmlFor="mc-lev" hint={`Illustrative retail maximum for ${inst.symbol}: 1:${maxLev}`}>
            <select id="mc-lev" className="input" value={lev} onChange={(e) => setLev(e.target.value)}>
              {LEVERAGES.map((l) => <option key={l} value={l}>1:{l}{l > maxLev ? " (professional clients only, where permitted)" : ""}</option>)}
            </select>
          </Field>
          <Field label="Price" htmlFor="mc-price" hint="Pre-filled with the reference price — edit to match your platform"><NumberInput id="mc-price" value={price} onChange={setPrice} /></Field>
          <Field label="Account currency" htmlFor="mc-ccy"><CurrencySelect id="mc-ccy" value={ccy} onChange={setCcy} /></Field>
        </div>
      </form>
      <ResultCard
        items={[
          { label: "Required margin", value: r.margin == null ? "—" : formatMoney(r.margin, ccy), big: true },
          { label: "Position value (notional)", value: r.notional == null ? "—" : formatMoney(r.notional, ccy) },
          { label: "Margin rate", value: `${(100 / Math.max(1, num(lev))).toFixed(2)}%` },
        ]}
        note={<RatesNote source={source} />}
      />
    </div>
  );
}
