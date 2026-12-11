"use client";
import Link from "next/link";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { flattenErrors, resetSchema } from "@/lib/validation";
import { FormAlert, PasswordField } from "./fields";
import { useSubmit } from "./useSubmit";

export function ResetForm() {
  const { errors, setErrors, formError, pending, post } = useSubmit();
  const [done, setDone] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = resetSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) return setErrors(flattenErrors(parsed.error));
    setErrors({});
    const r = await post("/api/auth/reset", parsed.data);
    if (r?.ok) setDone(true);
  }
  if (done) return <FormAlert tone="success">Your password has been updated. <Link href="/dashboard" className="font-semibold underline">Go to your dashboard</Link>.</FormAlert>;
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <PasswordField id="rp-1" name="password" label="New password" autoComplete="new-password" error={errors.password} meter />
      <PasswordField id="rp-2" name="confirmPassword" label="Confirm new password" autoComplete="new-password" error={errors.confirmPassword} />
      {formError && <FormAlert>{formError}</FormAlert>}
      <Button type="submit" size="lg" disabled={pending}>{pending && <Loader2 className="h-4 w-4 animate-spin" />}Update password</Button>
    </form>
  );
}
