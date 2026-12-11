import Link from "next/link";
import { MailCheck } from "lucide-react";
import { PreviewNotice } from "@/components/auth/PreviewNotice";
import { VerifyActions } from "@/components/auth/VerifyActions";
import { pageMetadata } from "@/lib/seo";
import { isSupabaseConfigured } from "@/lib/supabase";

export const metadata = pageMetadata({ title: "Verify Your Email", description: "Verify your email address to activate your AXERON PRIME account.", path: "/verify-email", noindex: true });

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ email?: string; type?: string; preview?: string }> }) {
  const sp = await searchParams;
  const preview = !isSupabaseConfigured();
  return (
    <>
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-soft text-emerald-700"><MailCheck className="h-7 w-7" aria-hidden /></span>
      <h1 className="mt-6 font-display text-3xl font-extrabold text-ink">Verify your email</h1>
      <p className="mb-8 mt-2 text-muted">
        We&apos;ve sent a verification link to {sp.email ? <strong className="text-ink">{sp.email}</strong> : "your email address"}. Click the link to activate your {sp.type === "demo" ? "demo account" : "account"}. The link expires after 24 hours.
      </p>
      {preview && <PreviewNotice>No email was sent. Use the button below to continue as if you had clicked the link.</PreviewNotice>}
      <VerifyActions email={sp.email ?? ""} preview={preview} />
      <ul className="mt-8 grid gap-2 text-sm text-muted">
        <li>• Check your spam or promotions folder.</li>
        <li>• Make sure the email address above is correct — <Link href="/register" className="font-semibold text-emerald-700">register again</Link> if not.</li>
        <li>• Still stuck? <Link href="/contact?topic=accounts" className="font-semibold text-emerald-700">Contact support</Link>.</li>
      </ul>
    </>
  );
}
