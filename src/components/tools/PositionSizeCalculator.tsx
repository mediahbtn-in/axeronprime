"use client";
import { useMemo, useState } from "react";
import { getInstrument } from "@/content/markets";
import { pipValue, positionSize, usdTable, type QuoteLike } from "@/lib/fx";
import type { MarketSnapshot } from "@/lib/market-types";
import { formatMoney } from "@/lib/utils";
import { CurrencySelect, Field, InstrumentSelect, NumberInput, ResultCard, num } from "./fields";
import { RatesNote } from "./RatesNote";

export function PositionSizeCalculator({ quotes, source }: { quotes: Record<string, QuoteLike>; source: MarketSnapshot["source"] }) {
  const [balance, setBalance] = useState("10000");
  const [ccy, setCcy] = useState("USD");
  const [risk, setRisk] = useState("1");
  const [stop, setStop] = useState("25");
  const [slug, setSlug] = useState("eur-usd");
  const usd = useMemo(() => usdTable(quotes), [quotes]);
  const inst = getInstrument(slug)!;
  const pv = pipValue(inst, 1, ccy, usd) ?? 0;
  const r = positionSize(num(balance), num(risk), num(stop), pv);
  const lots = Math.floor(r.lots * 100) / 100;
  const highRisk = num(risk) > 2;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <form className="card grid gap-5 p-7" onSubmit={(e) => e.preventDefault()}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Account balance" htmlFor="ps-bal"><NumberInput id="ps-bal" value={balance} onChange={setBalance} /></Field>
          <Field label="Account currency" htmlFor="ps-ccy"><CurrencySelect id="ps-ccy" value={ccy} onChange={setCcy} /></Field>
          <Field label="Risk per trade" htmlFor="ps-risk"><NumberInput id="ps-risk" value={risk} onChange={setRisk} step="0.1" suffix="%" /></Field>
          <Field label="Stop-loss distance" htmlFor="ps-stop"><NumberInput id="ps-stop" value={stop} onChange={setStop} step="0.1" suffix="pips" /></Field>
        </div>
        <Field label="Currency pair / instrument" htmlFor="ps-inst"><InstrumentSelect id="ps-inst" value={slug} onChange={setSlug} filter={(c) => c === "forex" || c === "commodities"} /></Field>
        {highRisk && <p className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">Risking more than 1–2% of your account on a single trade significantly increases the chance of large drawdowns.</p>}
      </form>
      <ResultCard
        items={[
          { label: "Suggested position size", value: `${lots.toFixed(2)} lots`, big: true },
          { label: "Amount at risk", value: formatMoney(r.riskAmount, ccy) },
          { label: "Units", value: Math.round(lots * inst.contractSize).toLocaleString("en-US") + ` ${inst.contractUnit}` },
          { label: "Pip value per lot", value: formatMoney(pv, ccy) },
        ]}
        note={<><RatesNote source={source} /> Rounded down to the nearest 0.01 lot. Stops are not guaranteed and slippage can cause larger losses.</>}
      />
    </div>
  );
}
