import Link from "next/link";
import { ForgotForm } from "@/components/auth/ForgotForm";
import { PreviewNotice } from "@/components/auth/PreviewNotice";
import { pageMetadata } from "@/lib/seo";
import { isSupabaseConfigured } from "@/lib/supabase";

export const metadata = pageMetadata({ title: "Reset Your Password", description: "Request a password reset link for your AXERON PRIME account.", path: "/forgot-password", noindex: true });

export default function ForgotPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-extrabold text-ink">Forgot your password?</h1>
      <p className="mb-8 mt-2 text-muted">Enter your email and we&apos;ll send you a secure link to reset it.</p>
      {!isSupabaseConfigured() && <PreviewNotice />}
      <ForgotForm />
      <p className="mt-8 text-center text-sm text-muted"><Link href="/login" className="font-semibold text-emerald-700 hover:underline">Back to log in</Link></p>
    </>
  );
}
