import Link from "next/link";
import { PreviewNotice } from "@/components/auth/PreviewNotice";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { pageMetadata } from "@/lib/seo";
import { isSupabaseConfigured } from "@/lib/supabase";

export const metadata = pageMetadata({ title: "Open an Account", description: "Open an AXERON PRIME live trading account or a free demo account.", path: "/register" });

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  return (
    <>
      <h1 className="font-display text-3xl font-extrabold text-ink">Open an account</h1>
      <p className="mb-8 mt-2 text-muted">It takes about two minutes to register.</p>
      {!isSupabaseConfigured() && <PreviewNotice>You can walk through registration and verification to preview the client area.</PreviewNotice>}
      <RegisterForm initialType={type === "demo" ? "demo" : "live"} />
      <p className="mt-8 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-emerald-700 hover:underline">Log in</Link></p>
    </>
  );
}
