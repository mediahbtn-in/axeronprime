import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "AXERON PRIME — Trade Beyond Limits";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const png = await readFile(path.join(process.cwd(), "public/brand/axeron-prime-logo-horizontal.png"));
  const logo = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(135deg,#101C2C 0%,#142B45 70%,#0E3B37 100%)", color: "white", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={528} height={120} alt="" />
        <div style={{ fontSize: 56, fontWeight: 800, marginTop: 60 }}>Trade Beyond Limits.</div>
        <div style={{ fontSize: 28, marginTop: 16, color: "rgba(255,255,255,.7)" }}>Forex · Commodities · Indices · Shares · Crypto CFDs</div>
        <div style={{ fontSize: 18, marginTop: 50, color: "rgba(255,255,255,.45)" }}>Leveraged trading carries a high risk of loss.</div>
      </div>
    ),
    size,
  );
}
