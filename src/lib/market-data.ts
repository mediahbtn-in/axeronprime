import "server-only";
import { instruments } from "@/content/markets";
import type { MarketSnapshot, Quote } from "./market-types";

const SAMPLE_NOTICE = "Sample data for illustration only. These are not live or real market prices.";

export function sampleSnapshot(fallbackReason?: string): MarketSnapshot {
  const quotes: Record<string, Quote> = {};
  for (const i of instruments) {
    quotes[i.slug] = { slug: i.slug, bid: i.sample.bid, ask: i.sample.ask, last: null, changePct: i.sample.changePct, timestamp: null };
  }
  return {
    source: "sample",
    provider: "None configured",
    asOf: new Date().toISOString(),
    notice: fallbackReason ? `${SAMPLE_NOTICE} (${fallbackReason})` : SAMPLE_NOTICE,
    quotes,
  };
}

type TwelveQuote = { symbol?: string; close?: string; percent_change?: string; timestamp?: number; code?: number; message?: string };

/**
 * Fetches quotes from Twelve Data when MARKET_DATA_API_KEY is set. Twelve Data's quote
 * endpoint supplies a last price but not bid/ask, so bid/ask are left null (never invented).
 * Any failure falls back to the clearly-labelled sample snapshot.
 */
export async function getMarketSnapshot(): Promise<MarketSnapshot> {
  const key = process.env.MARKET_DATA_API_KEY;
  if (!key) return sampleSnapshot();

  try {
    const symbols = instruments.map((i) => i.providerSymbol);
    const url = `https://api.twelvedata.com/quote?symbol=${encodeURIComponent(symbols.join(","))}&apikey=${encodeURIComponent(key)}`;
    const res = await fetch(url, { next: { revalidate: 30 } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as Record<string, TwelveQuote>;
    const quotes: Record<string, Quote> = {};
    let newest = 0;
    for (const inst of instruments) {
      const q = json[inst.providerSymbol];
      if (!q || q.code || !q.close) continue;
      const ts = q.timestamp ? q.timestamp * 1000 : null;
      if (ts && ts > newest) newest = ts;
      quotes[inst.slug] = {
        slug: inst.slug,
        bid: null,
        ask: null,
        last: Number(q.close),
        changePct: q.percent_change != null ? Number(q.percent_change) : null,
        timestamp: ts ? new Date(ts).toISOString() : null,
      };
    }
    if (Object.keys(quotes).length === 0) throw new Error("No quotes returned");
    return {
      source: "delayed",
      provider: "Twelve Data",
      asOf: new Date(newest || Date.now()).toISOString(),
      notice: "Indicative prices supplied by a third-party data provider and may be delayed. Not executable prices.",
      quotes,
    };
  } catch (e) {
    console.error("[market-data] provider error:", e);
    return sampleSnapshot("market data provider temporarily unavailable");
  }
}
