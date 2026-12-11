import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PREVIEW_COOKIE, verifySession, type Role, type SessionUser } from "./session";
import { createSupabaseServer, isSupabaseConfigured } from "./supabase";

export async function getCurrentUser(): Promise<SessionUser | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServer();
    const { data } = await supabase.auth.getUser();
    const u = data.user;
    if (!u) return null;
    const meta = (u.user_metadata ?? {}) as Record<string, string>;
    return {
      id: u.id,
      email: u.email ?? "",
      name: meta.full_name ?? u.email ?? "Client",
      country: meta.country,
      phone: meta.phone,
      accountIntent: meta.account_intent === "live" ? "live" : "demo",
      role: ((u.app_metadata as Record<string, string> | undefined)?.role as Role) ?? "client",
      mode: "supabase",
      emailVerified: Boolean(u.email_confirmed_at),
      createdAt: u.created_at,
    };
  }
  const store = await cookies();
  return verifySession(store.get(PREVIEW_COOKIE)?.value);
}

/** Role-based access control helper for server components and route handlers. */
export async function requireUser(roles: Role[] = ["client", "admin"]) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard");
  if (!roles.includes(user.role)) redirect("/dashboard");
  return user;
}
