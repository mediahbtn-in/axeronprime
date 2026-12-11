import { NextResponse } from "next/server";
import { guard, originOf, readJson } from "@/lib/auth-route";
import { createSupabaseServer, isSupabaseConfigured } from "@/lib/supabase";
import { forgotSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const blocked = guard(req, "resend", 3, 15 * 60_000);
  if (blocked) return blocked;
  const parsed = forgotSchema.safeParse(await readJson(req));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 422 });
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServer();
    await supabase.auth.resend({ type: "signup", email: parsed.data.email, options: { emailRedirectTo: `${originOf(req)}/auth/callback?next=/dashboard` } });
  }
  return NextResponse.json({ ok: true });
}
