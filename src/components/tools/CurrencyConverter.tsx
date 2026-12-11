"use client";
import { useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { ACCOUNT_CURRENCIES, convert, usdTable, type QuoteLike } from "@/lib/fx";
import type { MarketSnapshot } from "@/lib/market-types";
import { CurrencySelect, Field, NumberInput, ResultCard, num } from "./fields";
import { RatesNote } from "./RatesNote";

const CCYS = [...ACCOUNT_CURRENCIES, "MXN", "ZAR", "SGD"];

export function CurrencyConverter({ quotes, source }: { quotes: Record<string, QuoteLike>; source: MarketSnapshot["source"] }) {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("EUR");
  const [to, setTo] = useState("USD");
  const usd = useMemo(() => usdTable(quotes), [quotes]);
  const out = convert(num(amount), from, to, usd);
  const rate = convert(1, from, to, usd);
  const fmt = (n: number | null, c: string) => (n == null ? "—" : `${n.toLocaleString("en-US", { maximumFractionDigits: c === "JPY" ? 0 : 4 })} ${c}`);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <form className="card grid gap-5 p-7" onSubmit={(e) => e.preventDefault()}>
        <Field label="Amount" htmlFor="cc-amt"><NumberInput id="cc-amt" value={amount} onChange={setAmount} /></Field>
        <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <Field label="From" htmlFor="cc-from"><CurrencySelect id="cc-from" value={from} onChange={setFrom} options={CCYS} /></Field>
          <button type="button" aria-label="Swap currencies" onClick={() => { setFrom(to); setTo(from); }} className="grid h-11 w-11 place-items-center justify-self-center rounded-full ring-1 ring-line hover:bg-surface">
            <ArrowLeftRight className="h-4 w-4" />
          </button>
          <Field label="To" htmlFor="cc-to"><CurrencySelect id="cc-to" value={to} onChange={setTo} options={CCYS} /></Field>
        </div>
      </form>
      <ResultCard items={[{ label: `${num(amount).toLocaleString("en-US")} ${from} =`, value: fmt(out, to), big: true }, { label: "Reference rate", value: `1 ${from} = ${fmt(rate, to)}` }]} note={<RatesNote source={source} />} />
    </div>
  );
}
