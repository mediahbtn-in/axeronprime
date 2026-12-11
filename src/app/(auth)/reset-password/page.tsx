import { PreviewNotice } from "@/components/auth/PreviewNotice";
import { ResetForm } from "@/components/auth/ResetForm";
import { pageMetadata } from "@/lib/seo";
import { isSupabaseConfigured } from "@/lib/supabase";

export const metadata = pageMetadata({ title: "Choose a New Password", description: "Set a new password for your AXERON PRIME account.", path: "/reset-password", noindex: true });

export default function ResetPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-extrabold text-ink">Choose a new password</h1>
      <p className="mb-8 mt-2 text-muted">For your security, choose a password you haven&apos;t used before.</p>
      {!isSupabaseConfigured() && <PreviewNotice>Password reset is unavailable until the authentication service is connected.</PreviewNotice>}
      <ResetForm />
    </>
  );
}
