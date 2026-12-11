import { NextResponse } from "next/server";
import { sameOrigin } from "@/lib/auth-route";
import { PREVIEW_COOKIE } from "@/lib/session";
import { createSupabaseServer, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false }, { status: 403 });
  if (isSupabaseConfigured()) await (await createSupabaseServer()).auth.signOut();
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(PREVIEW_COOKIE);
  return res;
}
