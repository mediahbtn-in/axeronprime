"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { countries } from "@/lib/countries";
import { cn } from "@/lib/utils";
import { flattenErrors, registerSchema } from "@/lib/validation";
import { FormAlert, PasswordField, TextField } from "./fields";
import { useSubmit } from "./useSubmit";

export function RegisterForm({ initialType }: { initialType: "demo" | "live" }) {
  const router = useRouter();
  const [type, setType] = useState(initialType);
  const { errors, setErrors, formError, pending, post } = useSubmit();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      accountType: type,
      fullName: fd.get("fullName"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      country: fd.get("country"),
      password: fd.get("password"),
      confirmPassword: fd.get("confirmPassword"),
      acceptTerms: fd.get("acceptTerms") === "on",
      acceptPrivacy: fd.get("acceptPrivacy") === "on",
      acceptRisk: fd.get("acceptRisk") === "on",
      website: fd.get("website") || undefined,
    };
    const parsed = registerSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(flattenErrors(parsed.error));
      const first = Object.keys(flattenErrors(parsed.error))[0];
      document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    const r = await post<{ next: string }>("/api/auth/register", parsed.data);
    if (r?.ok) router.push(r.next);
  }

  const check = (name: string, label: React.ReactNode) => (
    <div>
      <label className="flex items-start gap-3 text-sm text-ink">
        <input type="checkbox" name={name} className="mt-0.5 h-4 w-4 shrink-0 accent-emerald" aria-invalid={!!errors[name]} />
        <span>{label}</span>
      </label>
      {errors[name] && <p className="field-error ml-7">{errors[name]}</p>}
    </div>
  );

  return (
    <>
      <div role="tablist" aria-label="Account type" className="mb-6 grid grid-cols-2 rounded-xl bg-surface p-1 ring-1 ring-line">
        {(["live", "demo"] as const).map((t) => (
          <button key={t} role="tab" type="button" aria-selected={type === t} onClick={() => setType(t)} className={cn("rounded-lg py-2.5 text-sm font-semibold transition", type === t ? "bg-white text-ink shadow-card" : "text-muted hover:text-ink")}>
            {t === "live" ? "Live account" : "Free demo account"}
          </button>
        ))}
      </div>
      <p className="mb-6 rounded-xl bg-surface p-4 text-sm text-muted">
        {type === "demo"
          ? "Practise with virtual funds. Demo accounts are simulated — no real money is deposited, traded or withdrawn."
          : "Live accounts require email verification, an appropriateness assessment and identity verification (KYC/AML) before trading is enabled. We'll guide you through each step after registration."}
      </p>
      <form onSubmit={onSubmit} noValidate className="grid gap-5">
        <TextField id="r-name" name="fullName" label="Full name (as on your ID)" autoComplete="name" error={errors.fullName} />
        <TextField id="r-email" name="email" type="email" label="Email address" autoComplete="email" error={errors.email} />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="r-phone" name="phone" type="tel" label="Phone number" autoComplete="tel" placeholder="+44 20 0000 0000" error={errors.phone} />
          <div>
            <label htmlFor="r-country" className="label">Country of residence</label>
            <select id="r-country" name="country" defaultValue="" autoComplete="country-name" className="input" aria-invalid={!!errors.country}>
              <option value="" disabled>Select…</option>
              {countries.map((c) => <option key={c}>{c}</option>)}
            </select>
            {errors.country && <p className="field-error">{errors.country}</p>}
          </div>
        </div>
        <PasswordField id="r-pass" name="password" label="Password" autoComplete="new-password" error={errors.password} meter />
        <PasswordField id="r-pass2" name="confirmPassword" label="Confirm password" autoComplete="new-password" error={errors.confirmPassword} />
        <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="grid gap-3 rounded-xl p-1">
          {check("acceptTerms", <>I have read and accept the <Link href="/legal/terms" target="_blank" className="font-semibold text-emerald-700 underline">Terms &amp; Conditions</Link>.</>)}
          {check("acceptPrivacy", <>I have read and accept the <Link href="/legal/privacy" target="_blank" className="font-semibold text-emerald-700 underline">Privacy Policy</Link>.</>)}
          {type === "live" && check("acceptRisk", <>I have read the <Link href="/legal/risk-disclosure" target="_blank" className="font-semibold text-emerald-700 underline">Risk Disclosure</Link> and understand that leveraged trading carries a high risk of loss.</>)}
        </div>
        {formError && <FormAlert>{formError}</FormAlert>}
        <Button type="submit" size="lg" disabled={pending}>{pending && <Loader2 className="h-4 w-4 animate-spin" />}{type === "live" ? "Create account & continue" : "Create demo account"}</Button>
      </form>
    </>
  );
}
