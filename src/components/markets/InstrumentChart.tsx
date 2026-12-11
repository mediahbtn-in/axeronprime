"use client";

import { useEffect, useRef, useState } from "react";
import { CandlestickSeries, ColorType, createChart, type UTCTimestamp } from "lightweight-charts";
import { makeCandles, slugSeed } from "@/lib/series";

const TF = { "1H": 3600, "4H": 14400, "1D": 86400 } as const;

/**
 * TradingView Lightweight Charts™ candlestick chart. Without a historical data provider this
 * renders a deterministic ILLUSTRATIVE series anchored to the displayed price and labels it.
 */
export function InstrumentChart({ slug, anchor, digits, label }: { slug: string; anchor: number; digits: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tf, setTf] = useState<keyof typeof TF>("1H");

  useEffect(() => {
    if (!ref.current) return;
    const chart = createChart(ref.current, {
      autoSize: true,
      layout: { background: { type: ColorType.Solid, color: "#0B1522" }, textColor: "rgba(255,255,255,.55)", fontFamily: "var(--font-inter)" },
      grid: { vertLines: { color: "rgba(255,255,255,.04)" }, horzLines: { color: "rgba(255,255,255,.05)" } },
      rightPriceScale: { borderColor: "rgba(255,255,255,.1)" },
      timeScale: { borderColor: "rgba(255,255,255,.1)", timeVisible: tf !== "1D" },
      crosshair: { mode: 1 },
    });
    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#00B88A",
      downColor: "#E5484D",
      borderVisible: false,
      wickUpColor: "#00B88A",
      wickDownColor: "#E5484D",
      priceFormat: { type: "price", precision: digits, minMove: Math.pow(10, -digits) },
    });
    const vol = anchor * (tf === "1H" ? 0.0018 : tf === "4H" ? 0.0035 : 0.008);
    const raw = makeCandles(120, anchor, vol, slugSeed(slug + tf), 0.05);
    const shift = anchor - raw[raw.length - 1].c;
    const end = Math.floor(Date.UTC(2026, 11, 11) / 1000);
    series.setData(raw.map((c, i) => ({ time: (end - (raw.length - i) * TF[tf]) as UTCTimestamp, open: c.o + shift, high: c.h + shift, low: c.l + shift, close: c.c + shift })));
    chart.timeScale().fitContent();
    return () => chart.remove();
  }, [slug, anchor, digits, tf]);

  return (
    <div className="overflow-hidden rounded-2xl bg-[#0B1522] ring-1 ring-white/10">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-300/90">{label}</span>
        <div className="flex gap-1" role="group" aria-label="Timeframe">
          {(Object.keys(TF) as (keyof typeof TF)[]).map((k) => (
            <button key={k} type="button" aria-pressed={tf === k} onClick={() => setTf(k)} className={`min-h-8 min-w-9 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${tf === k ? "bg-white/15 text-white" : "text-white/50 hover:text-white"}`}>
              {k}
            </button>
          ))}
        </div>
      </div>
      <div ref={ref} className="h-[340px] w-full md:h-[400px]" />
    </div>
  );
}
