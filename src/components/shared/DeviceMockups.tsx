import { makeCandles } from "@/lib/series";

function MiniChart({ w, h, seed, n = 30, line }: { w: number; h: number; seed: number; n?: number; line?: boolean }) {
  const c = makeCandles(n, 100, 2, seed, 0.4);
  const hi = Math.max(...c.map((x) => x.h));
  const lo = Math.min(...c.map((x) => x.l));
  const y = (v: number) => 4 + ((hi - v) / (hi - lo)) * (h - 8);
  const s = w / n;
  if (line) {
    const d = c.map((x, i) => `${i ? "L" : "M"}${(i * s + s / 2).toFixed(1)} ${y(x.c).toFixed(1)}`).join(" ");
    return (
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
        <path d={`${d} L${w} ${h} L0 ${h}Z`} fill="rgba(0,184,138,.15)" />
        <path d={d} fill="none" stroke="#00B88A" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
      {c.map((x, i) => {
        const up = x.c >= x.o;
        const col = up ? "#00B88A" : "#E5484D";
        const cx = i * s + s / 2;
        return (
          <g key={i}>
            <line x1={cx} x2={cx} y1={y(x.h)} y2={y(x.l)} stroke={col} strokeWidth=".8" />
            <rect x={cx - s * 0.3} y={y(Math.max(x.o, x.c))} width={s * 0.6} height={Math.max(1, Math.abs(y(x.o) - y(x.c)))} fill={col} />
          </g>
        );
      })}
    </svg>
  );
}

/** Desktop, tablet and mobile device mockups with illustrative charts. */
export function DeviceMockups() {
  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[620px] sm:h-[380px]" role="img" aria-label="AXERON PRIME platforms on desktop, tablet and mobile (illustration)">
      {/* desktop */}
      <div className="absolute left-0 top-0 w-[82%]">
        <div className="rounded-t-xl bg-[#0B1522] p-2 ring-1 ring-white/10 shadow-lift">
          <div className="flex items-center gap-1 px-1 pb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="ml-3 text-[9px] font-semibold text-white/50">MT5 · XAU/USD · H1</span>
          </div>
          <div className="grid aspect-[16/9] grid-cols-[1fr_22%] gap-1.5 rounded-md bg-[#0E1A2A] p-2">
            <MiniChart w={300} h={170} seed={21} n={40} />
            <div className="grid content-start gap-1">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="flex justify-between rounded bg-white/5 px-1.5 py-1">
                  <span className="h-1 w-6 rounded bg-white/25" />
                  <span className={`h-1 w-4 rounded ${i % 3 ? "bg-emerald/70" : "bg-loss/70"}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl bg-gradient-to-b from-[#C9D1DB] to-[#8D99A8]" />
      </div>
      {/* tablet */}
      <div className="absolute bottom-2 right-[12%] w-[38%] rounded-[18px] bg-[#0B1522] p-2 ring-4 ring-[#1B2A3E] shadow-lift">
        <div className="aspect-[4/3] rounded-lg bg-[#0E1A2A] p-2">
          <p className="text-[8px] font-semibold text-white/60">TradingView · EUR/USD</p>
          <div className="mt-1 h-[80%]"><MiniChart w={160} h={100} seed={5} n={26} line /></div>
        </div>
      </div>
      {/* phone */}
      <div className="absolute bottom-0 right-0 w-[19%] rounded-[16px] bg-[#0B1522] p-1.5 ring-4 ring-[#1B2A3E] shadow-lift">
        <div className="aspect-[9/19] rounded-[10px] bg-[#0E1A2A] p-1.5">
          <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-white/20" />
          <div className="h-[45%]"><MiniChart w={60} h={80} seed={9} n={16} /></div>
          <div className="mt-1 grid grid-cols-2 gap-1">
            <span className="rounded bg-loss/80 py-1 text-center text-[6px] font-bold text-white">SELL</span>
            <span className="rounded bg-emerald py-1 text-center text-[6px] font-bold text-white">BUY</span>
          </div>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="mt-1 h-1.5 rounded bg-white/10" />
          ))}
        </div>
      </div>
    </div>
  );
}
