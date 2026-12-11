import type { MarketSnapshot } from "@/lib/market-types";

export function RatesNote({ source }: { source: MarketSnapshot["source"] }) {
  return source === "sample" ? (
    <>Conversions use <strong className="text-white/80">sample reference rates</strong> (no market data provider connected). Results are illustrative — verify against live prices in your platform before trading.</>
  ) : (
    <>Conversions use indicative third-party rates that may be delayed. Results are estimates — your platform shows the exact values at execution.</>
  );
}
