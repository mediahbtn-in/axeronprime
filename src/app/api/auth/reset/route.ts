import { NextResponse } from "next/server";
import { guard, readJson } from "@/lib/auth-route";
import { createSupabaseServer, isSupabaseConfigured } from "@/lib/supabase";
import { flattenErrors, resetSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const blocked = guard(req, "reset", 5, 15 * 60_000);
  if (blocked) return blocked;
  const parsed = resetSchema.safeParse(await readJson(req));
  if (!parsed.success) return NextResponse.json({ ok: false, fieldErrors: flattenErrors(parsed.error) }, { status: 422 });
  if (!isSupabaseConfigured()) return NextResponse.json({ ok: false, error: "Password reset requires the authentication service, which is not connected in preview mode." }, { status: 503 });
  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ ok: false, error: "Your reset link has expired. Please request a new one." }, { status: 401 });
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return NextResponse.json({ ok: false, error: "We couldn't update your password. Please try again." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
