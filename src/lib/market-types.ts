export type Quote = {
  slug: string;
  bid: number | null;
  ask: number | null;
  last: number | null;
  changePct: number | null;
  timestamp: string | null;
};

export type MarketSnapshot = {
  /** "sample" = illustrative data only, never real prices. */
  source: "live" | "delayed" | "sample";
  provider: string;
  asOf: string;
  notice: string;
  quotes: Record<string, Quote>;
};
