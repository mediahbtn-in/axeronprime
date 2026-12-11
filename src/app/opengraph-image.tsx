import { ImageResponse } from "next/og";

export const alt = "AXERON PRIME — Trade Beyond Limits";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(135deg,#101C2C 0%,#142B45 70%,#0E3B37 100%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="120" height="98" viewBox="0 0 64 52">
            <path d="M27 2h10L18.5 40.5H8.5Z" fill="#E6EBF0" />
            <path d="M38.5 5 58 50H47.5L40.8 34.5c2.6-2.4 2.4-6.2-.1-8.6L35.6 14Z" fill="#C9D1DB" />
            <rect x="31" y="28.5" width="3.6" height="7.5" fill="#F2CF6B" />
            <rect x="36" y="23" width="3.6" height="7" fill="#F2CF6B" />
            <path d="M6 47C15 32 30 22 56 18.5 33 24 20 33 11.5 48Z" fill="#D9A93A" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: 4 }}>AXERON</div>
            <div style={{ fontSize: 26, letterSpacing: 18, color: "#F2CF6B" }}>PRIME</div>
          </div>
        </div>
        <div style={{ fontSize: 56, fontWeight: 800, marginTop: 60 }}>Trade Beyond Limits.</div>
        <div style={{ fontSize: 28, marginTop: 16, color: "rgba(255,255,255,.7)" }}>Forex · Commodities · Indices · Shares · Crypto CFDs</div>
        <div style={{ fontSize: 18, marginTop: 50, color: "rgba(255,255,255,.45)" }}>Leveraged trading carries a high risk of loss.</div>
      </div>
    ),
    size,
  );
}
