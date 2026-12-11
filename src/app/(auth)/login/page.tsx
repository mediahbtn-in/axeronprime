import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { PreviewNotice } from "@/components/auth/PreviewNotice";
import { getCurrentUser } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";
import { isSupabaseConfigured } from "@/lib/supabase";

export const metadata = pageMetadata({ title: "Log In", description: "Log in to your AXERON PRIME client area.", path: "/login", noindex: true });

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = sp.next?.startsWith("/dashboard") ? sp.next : "/dashboard";
  if (await getCurrentUser()) redirect(next);
  return (
    <>
      <h1 className="font-display text-3xl font-extrabold text-ink">Welcome back</h1>
      <p className="mb-8 mt-2 text-muted">Log in to your AXERON PRIME client area.</p>
      {!isSupabaseConfigured() && <PreviewNotice>Any valid email and password opens a preview of the client dashboard.</PreviewNotice>}
      <LoginForm next={next} linkError={sp.error === "link"} />
      <p className="mt-8 text-center text-sm text-muted">New to AXERON PRIME? <Link href="/register" className="font-semibold text-emerald-700 hover:underline">Open an account</Link></p>
    </>
  );
}
