import { portal } from "@/content/portal";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { ForexPairTable } from "@/components/markets/ForexPairTable";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { forexFaqs } from "@/content/faq";
import { getMarketSnapshot } from "@/lib/market-data";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const revalidate = 30;

export const metadata = pageMetadata({
  title: "Forex Trading — Currency Pairs, Spreads & Trading Hours",
  description: "Learn how Forex trading works and trade major, minor and exotic currency pairs with AXERON PRIME. Understand Forex spreads, trading costs, hours, advantages and risks.",
  path: "/forex",
});

const sessions = [
  { name: "Sydney", start: 21, end: 6 },
  { name: "Tokyo", start: 0, end: 9 },
  { name: "London", start: 7, end: 16 },
  { name: "New York", start: 12, end: 21 },
];

export default async function ForexPage() {
  const snapshot = await getMarketSnapshot();
  return (
    <>
      <JsonLd data={faqJsonLd(forexFaqs)} />
      <PageHero
        eyebrow="Forex trading"
        title="Trade the World's Largest Financial Market."
        intro="Speculate on the price movements of major, minor and exotic currency pairs with transparent pricing, powerful platforms and clear risk information."
        crumbs={[{ name: "Forex", path: "/forex" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={portal.signupUrl} size="lg">Open an Account</ButtonLink>
          <ButtonLink href={portal.signupUrl} variant="outline-light" size="lg">Try a Free Demo</ButtonLink>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Introduction</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-ink md:text-4xl">What is Forex trading?</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
              <p>Forex — short for foreign exchange — is the global market for buying and selling currencies. Businesses, banks, governments and individual traders exchange currencies around the clock across the world&apos;s major financial centres.</p>
              <p>As a retail trader with AXERON PRIME, you speculate on exchange-rate movements using CFDs. You never take ownership of the currencies; you profit or lose based on the change in price between opening and closing your trade.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">How Forex works</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-ink md:text-4xl">A worked example</h2>
            <ol className="mt-6 grid gap-4">
              {[
                ["Choose a pair", "EUR/USD is quoted at 1.0841 / 1.0842 (bid / ask). You believe the euro will strengthen."],
                ["Open a position", "You buy 1 standard lot (100,000 EUR) at 1.0842. At 1:30 leverage, the required margin is about USD 3,614."],
                ["Price moves", "If EUR/USD rises 40 pips to 1.0882 and you close at the bid, your gain is about USD 400 before swap costs."],
                ["Or against you", "If it falls 40 pips, you lose about USD 400. Losses can exceed what you expect if markets gap."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4 rounded-2xl bg-surface p-5">
                  <span className="num grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
                  <span><strong className="block font-display text-ink">{t}</strong><span className="text-sm text-muted">{d}</span></span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs text-muted">Hypothetical example for illustration only; excludes swap and other costs.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="surface" id="pairs">
        <SectionHeading eyebrow="Currency pairs" title="Major, minor and exotic pairs" intro="Majors include the US dollar and are typically the most liquid. Minors (crosses) pair two major currencies excluding USD. Exotics pair a major currency with an emerging-market currency and usually carry wider spreads." />
        <ForexPairTable initial={snapshot} />
      </Section>

      <Section id="costs">
        <SectionHeading eyebrow="Spreads & costs" title="Forex trading costs, explained clearly" intro="Know exactly what you pay before you trade." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Spread", "The difference between bid and ask. On Standard accounts, our fee is built into the spread."],
            ["Commission", "Raw/Pro accounts pay a fixed commission per lot in exchange for raw spreads, where available."],
            ["Swap (overnight financing)", "Positions held past the daily rollover incur a swap charge or credit based on interest-rate differentials."],
            ["Currency conversion", "Profits and losses in a currency other than your account currency are converted at the prevailing rate."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 60} className="h-full">
              <div className="card h-full p-6"><h3 className="font-display font-bold text-ink">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{d}</p></div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/accounts#pricing" variant="secondary">See account pricing <ArrowRight className="h-4 w-4" /></ButtonLink>
          <ButtonLink href="/tools/pip-calculator" variant="ghost">Calculate pip value</ButtonLink>
        </div>
      </Section>

      <Section tone="dark" id="hours">
        <SectionHeading tone="dark" eyebrow="Trading hours" title="Open 24 hours, five days a week" intro="The Forex market moves through four major sessions. Liquidity is usually highest when London and New York overlap (approx. 12:00–16:00 UTC)." />
        <div className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
          <div className="num mb-3 grid grid-cols-[84px_1fr] text-[11px] text-white/45 sm:grid-cols-[100px_1fr]">
            <span />
            <span className="flex justify-between">{[0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => <span key={h} className={h % 6 ? "hidden sm:inline" : undefined}>{String(h).padStart(2, "0")}<span className="hidden sm:inline">:00</span></span>)}</span>
          </div>
          {sessions.map((s) => {
            const segs = s.start < s.end ? [[s.start, s.end]] : [[s.start, 24], [0, s.end]];
            return (
              <div key={s.name} className="grid grid-cols-[84px_1fr] items-center py-2 sm:grid-cols-[100px_1fr]">
                <span className="text-sm font-semibold">{s.name}</span>
                <span className="relative h-7 rounded-md bg-white/5">
                  {segs.map(([a, b]) => (
                    <span key={a} className="absolute inset-y-0 rounded-md bg-gradient-to-r from-emerald/70 to-emerald/40" style={{ left: `${(a / 24) * 100}%`, width: `${((b - a) / 24) * 100}%` }} />
                  ))}
                </span>
              </div>
            );
          })}
          <p className="mt-4 text-xs text-white/50">Approximate session times in UTC; daylight saving changes may shift times by one hour. The market opens Sunday ~22:00 UTC and closes Friday ~22:00 UTC.</p>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Advantages & risks" title="A balanced view of Forex trading" />
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="card p-8">
            <h3 className="font-display text-xl font-bold text-ink">Potential advantages</h3>
            <ul className="mt-5 grid gap-3">
              {["High liquidity in major pairs", "Trade 24 hours a day, five days a week", "Ability to go long or short", "Small minimum trade sizes (from 0.01 lots)", "Wide range of educational resources and tools"].map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald" aria-hidden /><span>{x}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="card p-8">
            <h3 className="font-display text-xl font-bold text-ink">Key risks</h3>
            <ul className="mt-5 grid gap-3">
              {["Leverage magnifies losses as well as gains", "Prices can gap over weekends and news events", "Spreads can widen in volatile or illiquid conditions", "Overnight swap costs reduce returns on longer-term trades", "Emotional decision-making can lead to significant losses"].map((x) => (
                <li key={x} className="flex gap-3"><X className="mt-0.5 h-5 w-5 shrink-0 text-loss" aria-hidden /><span>{x}</span></li>
              ))}
            </ul>
            <Link href="/legal/risk-disclosure" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">Read the full risk disclosure <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="h-fit lg:sticky lg:top-28"><SectionHeading eyebrow="FAQ" title="Forex trading questions" /></div>
          <Accordion items={forexFaqs} />
        </div>
      </Section>
    </>
  );
}
