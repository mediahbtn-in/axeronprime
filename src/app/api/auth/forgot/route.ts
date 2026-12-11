import { NextResponse } from "next/server";
import { guard, originOf, readJson } from "@/lib/auth-route";
import { createSupabaseServer, isSupabaseConfigured } from "@/lib/supabase";
import { flattenErrors, forgotSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const blocked = guard(req, "forgot", 5, 15 * 60_000);
  if (blocked) return blocked;
  const parsed = forgotSchema.safeParse(await readJson(req));
  if (!parsed.success) return NextResponse.json({ ok: false, fieldErrors: flattenErrors(parsed.error) }, { status: 422 });
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServer();
    const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, { redirectTo: `${originOf(req)}/auth/callback?next=/reset-password` });
    if (error) console.error("[forgot]", error.message);
  }
  // Always return the same response so the endpoint cannot be used to discover accounts.
  return NextResponse.json({ ok: true, preview: !isSupabaseConfigured() });
}
