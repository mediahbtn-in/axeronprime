import Link from "next/link";
import { BadgeCheck, Circle, ShieldCheck } from "lucide-react";
import { Panel, PageTitle } from "@/components/dashboard/ui";
import { ButtonLink } from "@/components/ui/Button";
import { requireUser } from "@/lib/auth";
import { verificationSteps } from "@/lib/client-accounts";

export default async function Verification() {
  const user = await requireUser();
  const steps = verificationSteps(user);
  return (
    <>
      <PageTitle title="Verification" intro="We're required to verify the identity of every live account holder (KYC/AML)." />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Your progress">
          <ol className="grid gap-4">
            {steps.map((s, i) => (
              <li key={s.id} className="flex items-start gap-4 rounded-xl p-4 ring-1 ring-line">
                {s.done ? <BadgeCheck className="mt-0.5 h-5 w-5 text-emerald" aria-hidden /> : <Circle className="mt-0.5 h-5 w-5 text-line" aria-hidden />}
                <div className="flex-1">
                  <p className="font-semibold text-ink">Step {i + 1}: {s.label}</p>
                  <p className="text-sm text-muted">{s.done ? "Complete" : s.id === "appropriateness" ? "A short questionnaire about your trading knowledge and experience." : s.id === "identity" ? "A government-issued photo ID, verified by our regulated verification partner." : s.id === "address" ? "A recent utility bill or bank statement showing your address." : "Required"}</p>
                </div>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title="Secure verification">
          <ShieldCheck className="h-8 w-8 text-emerald-700" aria-hidden />
          <p className="mt-3 text-sm text-muted">
            Identity documents are collected only through a secure, compliant verification provider — never by email or through this website directly.
          </p>
          <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
            Our verification provider is not yet connected, so document upload is unavailable. Live trading cannot be enabled until verification is complete.
          </div>
          <ButtonLink href="/dashboard/support?topic=verification" variant="secondary" className="mt-5 w-full">Ask about verification</ButtonLink>
          <p className="mt-4 text-xs text-muted">Read how we handle your data in our <Link href="/legal/privacy" className="underline">Privacy Policy</Link>.</p>
        </Panel>
      </div>
    </>
  );
}
