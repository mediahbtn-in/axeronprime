import { makeCandles } from "@/lib/series";

/**
 * Hero trading-dashboard ILLUSTRATION. Rendered entirely as server-side SVG (no client JS).
 * Prices shown are illustrative and labelled as such.
 */
export function HeroDashboard() {
  const W = 560;
  const H = 260;
  const raw = makeCandles(42, 1.08, 0.0011, 11, 0.12);
  const shift = 1.08417 - raw[raw.length - 1].c;
  const candles = raw.map((c) => ({ o: c.o + shift, h: c.h + shift, l: c.l + shift, c: c.c + shift }));
  const hi = Math.max(...candles.map((c) => c.h));
  const lo = Math.min(...candles.map((c) => c.l));
  const y = (v: number) => 14 + ((hi - v) / (hi - lo)) * (H - 28);
  const step = (W - 60) / candles.length;
  const ma = candles.map((_, i) => {
    const s = candles.slice(Math.max(0, i - 6), i + 1);
    return s.reduce((a, c) => a + c.c, 0) / s.length;
  });
  const maPath = ma.map((v, i) => `${i ? "L" : "M"}${(i * step + step / 2).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const last = candles[candles.length - 1].c;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => hi - (hi - lo) * t);

  const gold = makeCandles(28, 2300, 9, 3, 0.6).map((c) => c.c);
  const gMin = Math.min(...gold);
  const gMax = Math.max(...gold);
  const gPath = gold.map((v, i) => `${i ? "L" : "M"}${(i * (150 / (gold.length - 1))).toFixed(1)} ${(40 - ((v - gMin) / (gMax - gMin)) * 36).toFixed(1)}`).join(" ");

  return (
    <div className="relative mx-auto w-full max-w-[640px]" aria-label="Illustration of the AXERON PRIME trading dashboard" role="img">
      {/* glow */}
      <div className="absolute -inset-10 rounded-[3rem] bg-emerald/10 blur-3xl" aria-hidden />

      <div className="relative overflow-hidden rounded-2xl bg-[#0B1522]/90 ring-1 ring-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] backdrop-blur">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex gap-1 text-[11px] font-semibold">
            {["EUR/USD", "XAU/USD", "GBP/USD", "NAS100"].map((s, i) => (
              <span key={s} className={i === 0 ? "rounded-md bg-white/10 px-2.5 py-1 text-white" : "px-2.5 py-1 text-white/45"}>{s}</span>
            ))}
          </div>
          <span className="text-[10px] font-medium uppercase tracking-wider text-white/35">Illustrative</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_150px] [&>*]:min-w-0">
          {/* chart */}
          <div className="border-r border-white/10 p-4">
            <div className="mb-2 flex items-baseline gap-3">
              <span className="font-display text-sm font-bold text-white">EUR/USD</span>
              <span className="num text-lg font-bold text-emerald">{last.toFixed(5)}</span>
              <span className="num text-xs font-semibold text-emerald">+0.18%</span>
              <span className="ml-auto flex gap-1 text-[10px] text-white/40">
                {["15m", "1H", "4H", "1D"].map((t) => (
                  <span key={t} className={t === "1H" ? "rounded bg-white/10 px-1.5 py-0.5 text-white" : "px-1.5 py-0.5"}>{t}</span>
                ))}
              </span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
              {ticks.map((t) => (
                <g key={t}>
                  <line x1="0" x2={W - 56} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,.06)" />
                  <text x={W - 50} y={y(t) + 3} fill="rgba(255,255,255,.35)" fontSize="10" className="num">{t.toFixed(4)}</text>
                </g>
              ))}
              {candles.map((c, i) => {
                const x = i * step + step / 2;
                const up = c.c >= c.o;
                const col = up ? "#00B88A" : "#E5484D";
                return (
                  <g key={i} style={{ animation: `fadeIn .4s ${i * 25}ms both` }}>
                    <line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} stroke={col} strokeWidth="1" />
                    <rect x={x - step * 0.32} y={y(Math.max(c.o, c.c))} width={step * 0.64} height={Math.max(1.5, Math.abs(y(c.o) - y(c.c)))} fill={col} rx="1" />
                  </g>
                );
              })}
              <path d={maPath} fill="none" stroke="#D9A93A" strokeWidth="1.6" strokeDasharray="1200" className="animate-draw" />
              <line x1="0" x2={W - 56} y1={y(last)} y2={y(last)} stroke="#00B88A" strokeDasharray="3 3" strokeWidth="1" />
              <rect x={W - 56} y={y(last) - 8} width="54" height="16" rx="3" fill="#00B88A" />
              <text x={W - 52} y={y(last) + 4} fill="#fff" fontSize="10" fontWeight="700" className="num">{last.toFixed(4)}</text>
            </svg>
          </div>

          {/* watchlist */}
          <div className="hidden p-3 text-[11px] sm:block">
            <p className="mb-2 font-semibold uppercase tracking-wider text-white/35">Watchlist</p>
            {[
              ["EUR/USD", "1.0842", 0.18],
              ["GBP/USD", "1.2674", -0.12],
              ["USD/JPY", "151.29", 0.27],
              ["XAU/USD", "2338.6", 0.62],
              ["US30", "38903", 0.35],
              ["BTC/USD", "66435", 2.41],
            ].map(([s, p, c]) => (
              <div key={s as string} className="flex items-center justify-between border-b border-white/5 py-1.5">
                <span className="font-semibold text-white/80">{s}</span>
                <span className="text-right">
                  <span className="num block text-white/90">{p}</span>
                  <span className={`num block ${(c as number) >= 0 ? "text-emerald" : "text-loss"}`}>{(c as number) >= 0 ? "+" : ""}{(c as number).toFixed(2)}%</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* floating: gold card */}
      <div className="absolute -left-6 bottom-10 hidden w-52 animate-floaty rounded-xl bg-white p-4 shadow-lift ring-1 ring-line sm:block">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-bold text-ink">Gold · XAU/USD</span>
          <span className="rounded bg-emerald-soft px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">+0.62%</span>
        </div>
        <p className="num mt-1 text-xl font-bold text-ink">2,338.45</p>
        <svg viewBox="0 0 150 42" className="mt-2 h-10 w-full">
          <defs>
            <linearGradient id="gfill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#D9A93A" stopOpacity=".35" />
              <stop offset="1" stopColor="#D9A93A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${gPath} L150 42 L0 42Z`} fill="url(#gfill)" />
          <path d={gPath} fill="none" stroke="#D9A93A" strokeWidth="1.8" strokeDasharray="1200" className="animate-draw" />
        </svg>
      </div>

      {/* floating: order ticket */}
      <div className="absolute -right-6 -top-14 hidden w-48 animate-floaty rounded-xl bg-white p-4 shadow-lift ring-1 ring-line [animation-delay:1.5s] md:block">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">EUR/USD · 1.00 lot</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <span className="rounded-lg bg-loss/10 px-2 py-2 text-center">
            <span className="block text-[10px] font-semibold text-loss">SELL</span>
            <span className="num text-sm font-bold text-ink">1.08412</span>
          </span>
          <span className="rounded-lg bg-emerald-soft px-2 py-2 text-center">
            <span className="block text-[10px] font-semibold text-emerald-700">BUY</span>
            <span className="num text-sm font-bold text-ink">1.08422</span>
          </span>
        </div>
        <p className="mt-2 text-center text-[10px] text-muted">Spread 1.0 · Illustrative</p>
      </div>
    </div>
  );
}
