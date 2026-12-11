import { NextResponse } from "next/server";
import { guard, originOf, readJson } from "@/lib/auth-route";
import { cookieOptions, previewModeAvailable, signSession } from "@/lib/session";
import { createSupabaseServer, isSupabaseConfigured } from "@/lib/supabase";
import { flattenErrors, registerSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const blocked = guard(req, "register", 5, 15 * 60_000);
  if (blocked) return blocked;
  const parsed = registerSchema.safeParse(await readJson(req));
  if (!parsed.success) return NextResponse.json({ ok: false, fieldErrors: flattenErrors(parsed.error) }, { status: 422 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true, next: "/verify-email" });

  const verifyUrl = `/verify-email?email=${encodeURIComponent(d.email)}&type=${d.accountType}`;

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServer();
    const { error } = await supabase.auth.signUp({
      email: d.email,
      password: d.password,
      options: {
        emailRedirectTo: `${originOf(req)}/auth/callback?next=/dashboard`,
        data: { full_name: d.fullName, phone: d.phone, country: d.country, account_intent: d.accountType, terms_accepted_at: new Date().toISOString() },
      },
    });
    if (error) {
      console.error("[register]", error.message);
      return NextResponse.json({ ok: false, error: "We couldn't create your account. If you already have one, try logging in or resetting your password." }, { status: 400 });
    }
    return NextResponse.json({ ok: true, next: verifyUrl });
  }

  if (!previewModeAvailable()) {
    return NextResponse.json({ ok: false, error: "Registration is temporarily unavailable. Please try again later." }, { status: 503 });
  }
  // PREVIEW MODE: no backend configured. Nothing is persisted; the password is discarded.
  const pending = await signSession({
    id: crypto.randomUUID(),
    email: d.email,
    name: d.fullName,
    phone: d.phone,
    country: d.country,
    accountIntent: d.accountType,
    role: "client",
    mode: "preview",
    emailVerified: false,
    createdAt: new Date().toISOString(),
  });
  const res = NextResponse.json({ ok: true, next: `${verifyUrl}&preview=1` });
  res.cookies.set("ap_preview_pending", pending, { ...cookieOptions, maxAge: 60 * 30 });
  return res;
}
