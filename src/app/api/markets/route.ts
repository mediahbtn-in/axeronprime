import { NextResponse } from "next/server";
import { getMarketSnapshot } from "@/lib/market-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const snap = await getMarketSnapshot();
  return NextResponse.json(snap, { headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30" } });
}
