"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { loginSchema, flattenErrors } from "@/lib/validation";
import { FormAlert, PasswordField, TextField } from "./fields";
import { useSubmit } from "./useSubmit";

export function LoginForm({ next, linkError }: { next: string; linkError?: boolean }) {
  const router = useRouter();
  const { errors, setErrors, formError, pending, post } = useSubmit();
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = loginSchema.safeParse(data);
    if (!parsed.success) return setErrors(flattenErrors(parsed.error));
    setErrors({});
    const r = await post("/api/auth/login", parsed.data);
    if (r?.ok) {
      router.replace(next);
      router.refresh();
    }
  }
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      {linkError && <FormAlert>That link is invalid or has expired. Please log in or request a new link.</FormAlert>}
      <TextField id="l-email" name="email" type="email" label="Email address" autoComplete="email" error={errors.email} />
      <div>
        <PasswordField id="l-pass" name="password" label="Password" autoComplete="current-password" error={errors.password} />
        <div className="mt-2 text-right"><Link href="/forgot-password" className="text-sm font-semibold text-emerald-700 hover:underline">Forgot password?</Link></div>
      </div>
      {formError && <FormAlert>{formError}</FormAlert>}
      <Button type="submit" size="lg" disabled={pending}>{pending && <Loader2 className="h-4 w-4 animate-spin" />}Log in</Button>
    </form>
  );
}
