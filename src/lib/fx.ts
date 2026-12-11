/**
 * Pure trading-math helpers shared by the calculators. All conversions go through USD using a
 * table of "USD value of 1 unit" per currency, derived from the current quotes (live when a
 * provider is configured, otherwise clearly-labelled sample reference rates).
 */
import type { Instrument } from "@/content/markets";

export const ACCOUNT_CURRENCIES = ["USD", "EUR", "GBP", "AUD", "JPY", "CHF", "CAD", "NZD"] as const;

export type QuoteLike = { slug: string; bid: number | null; ask: number | null; last: number | null };

export function mid(q: QuoteLike | undefined): number | null {
  if (!q) return null;
  if (q.bid != null && q.ask != null) return (q.bid + q.ask) / 2;
  return q.last;
}

/** Build a USD-value table: usd[CCY] = how many USD one unit of CCY is worth. */
export function usdTable(quotes: Record<string, QuoteLike>): Record<string, number> {
  const t: Record<string, number> = { USD: 1 };
  const direct: [string, string][] = [["EUR", "eur-usd"], ["GBP", "gbp-usd"], ["AUD", "aud-usd"], ["NZD", "nzd-usd"], ["XAU", "xau-usd"], ["XAG", "xag-usd"], ["BTC", "btc-usd"], ["ETH", "eth-usd"], ["SOL", "sol-usd"]];
  const inverse: [string, string][] = [["JPY", "usd-jpy"], ["CHF", "usd-chf"], ["CAD", "usd-cad"], ["MXN", "usd-mxn"], ["ZAR", "usd-zar"], ["SGD", "usd-sgd"]];
  for (const [ccy, slug] of direct) { const m = mid(quotes[slug]); if (m) t[ccy] = m; }
  for (const [ccy, slug] of inverse) { const m = mid(quotes[slug]); if (m) t[ccy] = 1 / m; }
  // Cross-derived for GBP-quoted / EUR-quoted indices
  return t;
}

export function convert(amount: number, from: string, to: string, usd: Record<string, number>): number | null {
  if (from === to) return amount;
  const f = usd[from];
  const tt = usd[to];
  if (!f || !tt) return null;
  return (amount * f) / tt;
}

/** Value of one pip for `lots` lots, expressed in the account currency. */
export function pipValue(inst: Instrument, lots: number, accountCcy: string, usd: Record<string, number>) {
  const inQuote = inst.pipSize * inst.contractSize * lots;
  return convert(inQuote, inst.quote, accountCcy, usd);
}

/** Margin required in the account currency. price = current instrument price. */
export function marginRequired(inst: Instrument, lots: number, price: number, leverage: number, accountCcy: string, usd: Record<string, number>) {
  const notionalQuote = lots * inst.contractSize * price;
  const marginQuote = notionalQuote / leverage;
  return { notional: convert(notionalQuote, inst.quote, accountCcy, usd), margin: convert(marginQuote, inst.quote, accountCcy, usd) };
}

export function positionSize(balance: number, riskPct: number, stopPips: number, pipValuePerLot: number) {
  const riskAmount = (balance * riskPct) / 100;
  if (stopPips <= 0 || pipValuePerLot <= 0) return { riskAmount, lots: 0 };
  return { riskAmount, lots: riskAmount / (stopPips * pipValuePerLot) };
}

export function profitLoss(inst: Instrument, direction: "buy" | "sell", entry: number, exit: number, lots: number, accountCcy: string, usd: Record<string, number>) {
  const diff = (exit - entry) * (direction === "buy" ? 1 : -1);
  const pips = diff / inst.pipSize;
  const plQuote = diff * inst.contractSize * lots;
  return { pips, pl: convert(plQuote, inst.quote, accountCcy, usd) };
}
