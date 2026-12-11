"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "./fields";
import { useSubmit } from "./useSubmit";

export function VerifyActions({ email, preview }: { email: string; preview: boolean }) {
  const router = useRouter();
  const { formError, pending, post } = useSubmit();
  const [resent, setResent] = useState(false);
  if (preview) {
    return (
      <div className="grid gap-3">
        <Button size="lg" disabled={pending} onClick={async () => { const r = await post<{ next: string }>("/api/auth/preview-verify", {}); if (r?.ok) router.replace(r.next); }}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}Simulate email verification (preview only)
        </Button>
        {formError && <FormAlert>{formError}</FormAlert>}
      </div>
    );
  }
  return (
    <div className="grid gap-3">
      <Button variant="secondary" size="lg" disabled={pending || resent || !email} onClick={async () => { const r = await post("/api/auth/resend", { email }); if (r?.ok) setResent(true); }}>
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}{resent ? "Verification email sent" : "Resend verification email"}
      </Button>
      {formError && <FormAlert>{formError}</FormAlert>}
    </div>
  );
}
