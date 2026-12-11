import { makeCandles } from "@/lib/series";

/** Abstract, brand-consistent SVG backdrops for each asset class (no stock photography needed). */
export function MarketVisual({ kind, className }: { kind: "forex" | "commodities" | "indices" | "crypto"; className?: string }) {
  return (
    <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <radialGradient id={`rg-${kind}`} cx="80%" cy="10%" r="80%">
          <stop offset="0" stopColor={kind === "commodities" ? "#D9A93A" : kind === "crypto" ? "#6C7BFF" : "#00B88A"} stopOpacity=".45" />
          <stop offset="1" stopColor="#101C2C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="360" fill="#101C2C" />
      <rect width="600" height="360" fill={`url(#rg-${kind})`} />
      {kind === "forex" && <Forex />}
      {kind === "commodities" && <Commodities />}
      {kind === "indices" && <Indices />}
      {kind === "crypto" && <Crypto />}
    </svg>
  );
}

function Forex() {
  const lines = [0, 1, 2, 3, 4, 5];
  return (
    <g>
      {lines.map((i) => (
        <path key={i} d={`M-20 ${220 - i * 18} C 150 ${120 + i * 30}, 380 ${300 - i * 40}, 640 ${80 + i * 14}`} fill="none" stroke={i % 2 ? "#00B88A" : "#C9D1DB"} strokeOpacity={0.15 + i * 0.07} strokeWidth="1.5" />
      ))}
      {["EUR", "USD", "GBP", "JPY", "AUD", "CHF"].map((c, i) => (
        <g key={c} transform={`translate(${380 + (i % 3) * 70} ${40 + Math.floor(i / 3) * 62})`}>
          <circle r="24" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)" />
          <text textAnchor="middle" y="4" fontSize="11" fontWeight="700" fill="rgba(255,255,255,.75)" fontFamily="var(--font-manrope)">{c}</text>
        </g>
      ))}
    </g>
  );
}

function Commodities() {
  const pts = makeCandles(30, 50, 3, 4, 0.7).map((c) => c.c);
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${i * 21} ${210 - ((p - min) / (max - min)) * 150}`).join(" ");
  return (
    <g>
      <path d={`${d} L620 360 L0 360Z`} fill="rgba(217,169,58,.14)" />
      <path d={d} fill="none" stroke="#F2CF6B" strokeWidth="2" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${400 + i * 48} ${40 + (i % 2) * 22})`}>
          <path d="M0 40 L10 0 H56 L66 40Z" fill="url(#goldbar)" opacity=".9" />
        </g>
      ))}
      <defs>
        <linearGradient id="goldbar" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F2CF6B" />
          <stop offset="1" stopColor="#A87C1E" />
        </linearGradient>
      </defs>
    </g>
  );
}

function Indices() {
  const bars = Array.from({ length: 22 }, (_, i) => 40 + Math.abs(Math.sin(i * 0.7)) * 60 + i * 6);
  return (
    <g>
      {bars.map((h, i) => (
        <rect key={i} x={20 + i * 27} y={300 - h} width="16" height={h} rx="3" fill={i % 5 === 3 ? "#E5484D" : "#00B88A"} opacity={0.25 + (i / bars.length) * 0.55} />
      ))}
      <path d={bars.map((h, i) => `${i ? "L" : "M"}${28 + i * 27} ${290 - h}`).join(" ")} fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" />
    </g>
  );
}

function Crypto() {
  const nodes = Array.from({ length: 14 }, (_, i) => ({ x: 300 + Math.cos(i * 1.3) * (90 + (i % 4) * 45), y: 140 + Math.sin(i * 1.7) * (60 + (i % 3) * 30) }));
  return (
    <g>
      {nodes.map((a, i) =>
        nodes.slice(i + 1, i + 4).map((b, j) => <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#8EA0FF" strokeOpacity=".25" />),
      )}
      {nodes.map((n, i) => (
        <polygon key={i} points={hex(n.x, n.y, 8 + (i % 3) * 4)} fill={i % 4 === 0 ? "#00B88A" : "rgba(142,160,255,.35)"} stroke="rgba(255,255,255,.35)" />
      ))}
    </g>
  );
}

function hex(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => `${(cx + r * Math.cos((Math.PI / 3) * i)).toFixed(1)},${(cy + r * Math.sin((Math.PI / 3) * i)).toFixed(1)}`).join(" ");
}
