import { NextResponse } from "next/server";
import { guard, readJson } from "@/lib/auth-route";
import { PREVIEW_COOKIE, cookieOptions, previewModeAvailable, signSession } from "@/lib/session";
import { createSupabaseServer, isSupabaseConfigured } from "@/lib/supabase";
import { flattenErrors, loginSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const blocked = guard(req, "login", 10, 10 * 60_000);
  if (blocked) return blocked;
  const parsed = loginSchema.safeParse(await readJson(req));
  if (!parsed.success) return NextResponse.json({ ok: false, fieldErrors: flattenErrors(parsed.error) }, { status: 422 });
  const { email, password } = parsed.data;

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServer();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      const unconfirmed = /confirm/i.test(error.message);
      return NextResponse.json(
        { ok: false, error: unconfirmed ? "Please verify your email address before logging in." : "Incorrect email or password.", unconfirmed },
        { status: 401 },
      );
    }
    return NextResponse.json({ ok: true });
  }

  if (!previewModeAvailable()) return NextResponse.json({ ok: false, error: "Login is temporarily unavailable." }, { status: 503 });
  // PREVIEW MODE: no credential store exists, so any well-formed login opens a preview session.
  const name = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const res = NextResponse.json({ ok: true, preview: true });
  res.cookies.set(
    PREVIEW_COOKIE,
    await signSession({ id: crypto.randomUUID(), email, name, accountIntent: "demo", role: "client", mode: "preview", emailVerified: true, createdAt: new Date().toISOString() }),
    cookieOptions,
  );
  return res;
}
