"use client";
import { useEffect, useRef, useState } from "react";
import type { MarketSnapshot } from "@/lib/market-types";

/** Polls /api/markets while a real provider is configured. Sample data is never animated. */
export function useMarketData(initial: MarketSnapshot, intervalMs = 30_000) {
  const [snap, setSnap] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const prev = useRef(initial);

  useEffect(() => {
    if (initial.source === "sample") return;
    let alive = true;
    const tick = async () => {
      if (document.hidden) return;
      try {
        const r = await fetch("/api/markets", { cache: "no-store" });
        if (!r.ok) throw new Error(String(r.status));
        const next = (await r.json()) as MarketSnapshot;
        if (!alive) return;
        setSnap((old) => {
          prev.current = old;
          return next;
        });
        setError(null);
      } catch {
        if (alive) setError("Unable to refresh prices. Showing the last available data.");
      }
    };
    const id = setInterval(tick, intervalMs);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [initial.source, intervalMs]);

  return { snap, prev: prev.current, error };
}
