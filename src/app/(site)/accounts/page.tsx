import { portal } from "@/content/portal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AccountCards, AccountComparison } from "@/components/shared/AccountCards";
import { ButtonLink } from "@/components/ui/Button";
import { SampleNote } from "@/components/ui/Badge";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { fundingMethods } from "@/content/accounts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Forex Trading Accounts — Standard, Raw/Pro & Demo",
  description: "Compare AXERON PRIME Forex trading accounts. Standard spread-only pricing, Raw/Pro accounts with commission, and free demo accounts. Understand spreads, commissions, swaps and funding.",
  path: "/accounts",
});

const flow = [
  { t: "Register", d: "Create your profile with your name, email, phone and country of residence." },
  { t: "Verify your email", d: "Confirm your email address using the secure link we send you." },
  { t: "Complete your profile", d: "Answer suitability and appropriateness questions about your trading knowledge and experience." },
  { t: "Verify your identity", d: "Complete KYC/AML checks through our secure verification partner before live trading is enabled." },
  { t: "Fund your account", d: "Deposit using a supported method in your own name." },
  { t: "Start trading", d: "Download your platform and log in with your trading credentials." },
];

export default function AccountsPage() {
  return (
    <>
      <PageHero eyebrow="Trading accounts" title="Choose an Account That Fits Your Trading Style." intro="Transparent pricing, clearly explained. Compare Standard, Raw/Pro and Demo accounts — then open the one that suits you." crumbs={[{ name: "Accounts", path: "/accounts" }]}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={portal.signupUrl} size="lg">Open Live Account</ButtonLink>
          <ButtonLink href={portal.signupUrl} variant="outline-light" size="lg">Try Free Demo</ButtonLink>
        </div>
      </PageHero>

      <Section><AccountCards /></Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Compare" title="Account comparison" />
        <AccountComparison />
      </Section>

      <Section id="pricing">
        <SectionHeading eyebrow="Pricing structure" title="How our pricing works" intro="Two straightforward models. Choose the one that matches how often and how large you trade." />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="card p-8">
            <p className="eyebrow">Standard</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink">Spread-only pricing</h3>
            <p className="mt-3 text-muted">Our fee is included in the spread. There is no separate commission on FX trades.</p>
            <div className="mt-6 rounded-xl bg-surface p-5 text-sm">
              <p className="font-semibold text-ink">Example: 1 lot EUR/USD, typical spread 1.0 pip</p>
              <p className="num mt-2 text-muted">Cost = 1.0 pip × USD 10 per pip = <strong className="text-ink">USD 10.00</strong> round turn</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="card p-8">
            <p className="eyebrow">Raw / Pro</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink">Raw spread + commission</h3>
            <p className="mt-3 text-muted">Access raw interbank-style spreads, where available, plus a fixed commission per lot per side.</p>
            <div className="mt-6 rounded-xl bg-surface p-5 text-sm">
              <p className="font-semibold text-ink">Example: 1 lot EUR/USD, raw spread 0.1 pip</p>
              <p className="num mt-2 text-muted">Cost = (0.1 × USD 10) + (USD 3.50 × 2) = <strong className="text-ink">USD 8.00</strong> round turn</p>
            </div>
          </Reveal>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl bg-surface p-7">
            <h3 className="font-display text-lg font-bold text-ink">Trading commissions</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Commissions apply on Raw/Pro accounts only and are charged when a position is opened and closed. Commission for share CFDs and other asset classes may differ and is shown in the platform contract specifications.</p>
          </Reveal>
          <Reveal delay={80} className="rounded-2xl bg-surface p-7">
            <h3 className="font-display text-lg font-bold text-ink">Swap fees</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Positions held open past the daily rollover (typically 22:00 UTC) are subject to overnight financing. A triple swap is usually applied on Wednesdays for FX to account for the weekend. Rates are visible in your platform before you trade. Swap-free arrangements, where offered, are subject to eligibility.</p>
          </Reveal>
        </div>
        <SampleNote className="mt-6">Pricing examples use illustrative figures and are for explanation only. Final fees will be confirmed in the approved product schedule.</SampleNote>
      </Section>

      <Section tone="surface" id="funding">
        <SectionHeading eyebrow="Deposits & withdrawals" title="Funding your account" intro="Funds must come from an account in your own name. Withdrawals are returned to the original source where possible, in line with anti-money-laundering requirements." />
        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line shadow-card">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead className="bg-surface/60"><tr><th>Method</th><th>Deposit time</th><th>Withdrawal time</th><th>Fees</th></tr></thead>
              <tbody>
                {fundingMethods.map((m) => (
                  <tr key={m.method}><th scope="row" className="px-4 py-4 text-left font-semibold text-ink">{m.method}</th><td className="text-muted">{m.deposit}</td><td className="text-muted">{m.withdrawal}</td><td className="whitespace-normal text-muted">{m.fee}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <SampleNote className="mt-4">Indicative processing times; methods available depend on your country of residence and will be confirmed at launch.</SampleNote>
      </Section>

      <Section id="how-to-open">
        <SectionHeading eyebrow="Registration flow" title="How to open a live account" intro="A clear, secure process designed to keep you and your money protected." />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {flow.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 60} className="card p-6">
              <span className="num font-display text-4xl font-extrabold text-emerald/30">0{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">{s.t}</h3>
              <p className="mt-1.5 text-sm text-muted">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href={portal.signupUrl} size="lg">Start your application <ArrowRight className="h-4 w-4" /></ButtonLink>
          <Link href="/legal/regulatory#eligibility" className="text-sm font-semibold text-emerald-700 underline">Client eligibility</Link>
        </div>
      </Section>
    </>
  );
}
