"use client";
import { useState } from "react";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { flattenErrors, forgotSchema } from "@/lib/validation";
import { FormAlert, TextField } from "./fields";
import { useSubmit } from "./useSubmit";

export function ForgotForm() {
  const { errors, setErrors, formError, pending, post } = useSubmit();
  const [sent, setSent] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = forgotSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) return setErrors(flattenErrors(parsed.error));
    setErrors({});
    const r = await post("/api/auth/forgot", parsed.data);
    if (r?.ok) setSent(parsed.data.email);
  }
  if (sent) return (
    <div className="rounded-2xl bg-emerald-soft p-6 text-center" role="status">
      <MailCheck className="mx-auto h-9 w-9 text-emerald-700" aria-hidden />
      <p className="mt-3 font-semibold text-ink">Check your inbox</p>
      <p className="mt-1 text-sm text-muted">If an account exists for <strong>{sent}</strong>, you&apos;ll receive a link to reset your password. The link expires after a short time.</p>
    </div>
  );
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <TextField id="f-email" name="email" type="email" label="Email address" autoComplete="email" error={errors.email} />
      {formError && <FormAlert>{formError}</FormAlert>}
      <Button type="submit" size="lg" disabled={pending}>{pending && <Loader2 className="h-4 w-4 animate-spin" />}Send reset link</Button>
    </form>
  );
}
