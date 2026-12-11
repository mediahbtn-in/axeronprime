import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sameOrigin } from "@/lib/auth-route";
import { PREVIEW_COOKIE, cookieOptions, signSession, verifySession } from "@/lib/session";
import { isSupabaseConfigured } from "@/lib/supabase";

/** Preview mode only: stands in for clicking the emailed verification link. */
export async function POST(req: Request) {
  if (isSupabaseConfigured() || !sameOrigin(req)) return NextResponse.json({ ok: false }, { status: 404 });
  const store = await cookies();
  const pending = await verifySession(store.get("ap_preview_pending")?.value);
  if (!pending) return NextResponse.json({ ok: false, error: "Your verification session has expired. Please register again." }, { status: 400 });
  const res = NextResponse.json({ ok: true, next: "/dashboard?welcome=1" });
  res.cookies.set(PREVIEW_COOKIE, await signSession({ ...pending, emailVerified: true }), cookieOptions);
  res.cookies.delete("ap_preview_pending");
  return res;
}
