import { portal } from "@/content/portal";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, BadgeCheck, Cpu, Eye, FileText, Headphones, Lock, MonitorSmartphone, Scale, ShieldCheck, Zap } from "lucide-react";
import { HeroDashboard } from "@/components/home/HeroDashboard";
import { MarketVisual } from "@/components/home/MarketVisual";
import { MarketTable } from "@/components/markets/MarketTable";
import { AccountCards, AccountComparison } from "@/components/shared/AccountCards";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { DeviceMockups } from "@/components/shared/DeviceMockups";
import { Pathway } from "@/components/shared/Pathway";
import { ToolIcon } from "@/components/shared/ToolIcon";
import { Accordion } from "@/components/ui/Accordion";
import { SampleNote } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { articles } from "@/content/education";
import { homeFaqs } from "@/content/faq";
import { platforms } from "@/content/platforms";
import { certifications, companyStats, regulatory } from "@/content/site";
import { signalsSupported, tools } from "@/content/tools";
import { getMarketSnapshot } from "@/lib/market-data";
import { faqJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const revalidate = 30;

export const metadata = pageMetadata({
  title: "Online Forex Broker & CFD Trading Platform",
  description:
    "AXERON PRIME — Forex trading, gold trading and CFDs on indices, shares and crypto. Transparent spreads, MetaTrader, TradingView and cTrader platforms, and tools to trade with confidence. Trading involves risk.",
  path: "/",
});

const trust = ["Competitive pricing", "Advanced trading platforms", "Transparent trading conditions", "Dedicated customer support"];

const features = [
  { icon: Scale, title: "Competitive Trading Conditions", text: "Access transparent spreads and clearly explained trading costs — no hidden fees, no surprises." },
  { icon: Cpu, title: "Advanced Trading Technology", text: "Use powerful trading platforms with advanced charting and analytical capabilities." },
  { icon: Zap, title: "Fast Execution", text: "Experience efficient order execution supported by modern trading infrastructure." },
  { icon: Headphones, title: "Dedicated Support", text: "Get assistance from a professional customer support team whenever markets are open." },
];

const marketCards = [
  { key: "forex" as const, title: "Forex", text: "Trade major, minor and exotic currency pairs.", highlights: ["EUR/USD, GBP/USD, USD/JPY", "Majors, minors & exotics", "24 hours, 5 days a week"], href: "/forex" },
  { key: "commodities" as const, title: "Commodities", text: "Explore gold, silver, oil and other commodity markets.", highlights: ["Gold & silver vs USD", "WTI & Brent crude oil", "Natural gas"], href: "/markets?category=commodities" },
  { key: "indices" as const, title: "Indices", text: "Access major global stock market indices.", highlights: ["US30, NAS100, SPX500", "GER40 and UK100", "Trade rising or falling markets"], href: "/markets?category=indices" },
  { key: "crypto" as const, title: "Cryptocurrencies", text: "Explore supported cryptocurrency markets.", highlights: ["Bitcoin, Ethereum, Solana", "Trade CFDs, no wallet needed", "Extremely volatile — trade with care"], href: "/markets?category=crypto" },
];

export default async function HomePage() {
  const snapshot = await getMarketSnapshot();
  const verifiedStats = companyStats.filter((s) => s.verified);
  const verifiedCerts = certifications.filter((c) => c.verified);

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* HERO */}
      <section className="hero-bg relative overflow-hidden pb-20 pt-32 text-white md:pb-28 md:pt-40">
        <div className="grid-overlay pointer-events-none absolute inset-0" aria-hidden />
        <div className="container relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
          <div className="animate-fadeUp">
            <p className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-emerald ring-1 ring-white/10">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> Trade Beyond Limits
            </p>
            <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl xl:text-[4.1rem]">
              Trade the Markets.
              <br />
              <span className="bg-gradient-to-r from-emerald via-[#4FD6B0] to-gold-light bg-clip-text text-transparent">Unlock Your Potential.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">
              Experience a smarter way to trade global financial markets with advanced technology, competitive trading conditions, and tools designed to help you make informed trading decisions.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={portal.signupUrl} size="lg">
                Start Trading <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/markets" variant="outline-light" size="lg">
                Explore Markets
              </ButtonLink>
            </div>
            <ul className="mt-10 grid max-w-lg gap-x-6 gap-y-3 sm:grid-cols-2">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm text-white/75">
                  <BadgeCheck className="h-4 w-4 shrink-0 text-emerald" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-lg text-xs leading-relaxed text-white/45">
              Leveraged trading carries a high risk of loss and is not suitable for everyone.{" "}
              <Link href="/legal/risk-disclosure" className="underline hover:text-white">Read our risk disclosure</Link>.
            </p>
          </div>
          <HeroDashboard />
        </div>
      </section>

      {/* LIVE MARKET OVERVIEW */}
      <Section id="markets">
        <SectionHeading
          eyebrow="Market overview"
          title="Explore Global Markets"
          intro="Browse prices across Forex, commodities, indices, shares and cryptocurrencies. Search for an instrument or filter by asset class."
          action={<ButtonLink href="/markets" variant="secondary">View All Markets <ArrowRight className="h-4 w-4" /></ButtonLink>}
        />
        <Reveal>
          <Suspense>
            <MarketTable initial={snapshot} limitPerCategory={6} />
          </Suspense>
        </Reveal>
      </Section>

      {/* WHY CHOOSE US */}
      <Section tone="surface">
        <SectionHeading eyebrow="Why AXERON PRIME" title={<>Everything You Need to Trade <span className="text-emerald-700">with Confidence.</span></>} align="center" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80} className="h-full">
              <div className="card card-hover group h-full p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-emerald transition-colors group-hover:bg-emerald group-hover:text-white">
                  <f.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ACCOUNTS */}
      <Section id="accounts">
        <SectionHeading eyebrow="Trading accounts" title="Choose an Account That Fits Your Trading Style." intro="Simple, transparent account options — from all-in Standard pricing to raw spreads with commission, plus a free demo to practise." />
        <AccountCards />
        <div className="mt-14">
          <h3 className="mb-5 font-display text-xl font-bold text-ink">Compare accounts</h3>
          <AccountComparison />
        </div>
      </Section>

      {/* PLATFORMS */}
      <Section tone="dark" className="overflow-hidden">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <SectionHeading tone="dark" eyebrow="Trading platforms" title="Powerful Platforms. Smarter Trading." intro="Trade on industry-leading platforms or our own browser-based WebTrader — on desktop, web, tablet and mobile." />
          <Reveal><DeviceMockups /></Reveal>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {platforms.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60} className="h-full">
              <article className="flex h-full flex-col rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/[0.07] hover:ring-emerald/40">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-navy-600 to-navy font-display text-xs font-extrabold text-white ring-1 ring-white/15">{p.short.slice(0, 3).toUpperCase()}</span>
                <h3 className="mt-5 font-display text-lg font-bold">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{p.description}</p>
                <ul className="mt-4 grid gap-1.5 text-sm text-white/75">
                  {p.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" />{f}</li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-1.5 text-xs text-white/45"><MonitorSmartphone className="h-3.5 w-3.5" aria-hidden /> {p.devices.join(" · ")}</p>
                <Link href={`/platforms/${p.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-emerald hover:gap-2.5 transition-all">
                  Learn more <span className="sr-only">about {p.name}</span><ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/platforms" variant="outline-light" size="lg">Explore Trading Platforms <ArrowRight className="h-4 w-4" /></ButtonLink>
        </div>
      </Section>

      {/* GLOBAL MARKETS */}
      <Section>
        <SectionHeading eyebrow="Global markets" title="One Account. Multiple Market Opportunities." intro="Access a range of global markets as CFDs from a single account." />
        <div className="grid gap-6 md:grid-cols-2">
          {marketCards.map((m, i) => (
            <Reveal key={m.key} delay={(i % 2) * 90}>
              <Link href={m.href} className="group relative block overflow-hidden rounded-3xl bg-midnight text-white shadow-card transition hover:shadow-lift">
                <MarketVisual kind={m.key} className="absolute inset-0 h-full w-full opacity-90 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/70 to-transparent" aria-hidden />
                <div className="relative flex min-h-[340px] flex-col justify-end p-8 md:p-10">
                  <h3 className="font-display text-3xl font-extrabold">{m.title}</h3>
                  <p className="mt-2 max-w-sm text-white/75">{m.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {m.highlights.map((h) => (
                      <li key={h} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85 ring-1 ring-white/15 backdrop-blur">{h}</li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald">
                    Explore market <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* TOOLS */}
      <Section tone="surface">
        <SectionHeading eyebrow="Trading tools" title="Make Better-Informed Trading Decisions." intro="Free calculators and research tools to help you plan trades and manage risk." action={<ButtonLink href="/tools" variant="secondary">All tools <ArrowRight className="h-4 w-4" /></ButtonLink>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t, i) => (
            <Reveal key={t.slug} delay={i * 50} className="h-full">
              <Link href={`/tools/${t.slug}`} className="card card-hover group flex h-full flex-col p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-soft text-emerald-700 transition group-hover:bg-emerald group-hover:text-white">
                  <ToolIcon name={t.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display font-bold text-ink">{t.name}</h3>
                <p className="mt-1.5 flex-1 text-sm text-muted">{t.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">Open tool <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={tools.length * 50} className="h-full">
            <Link href="/education/risk-management-essentials" className="hero-bg flex h-full flex-col justify-between rounded-2xl p-6 text-white">
              <span className="font-display text-lg font-bold">Plan risk before every trade</span>
              <span className="mt-4 text-sm text-white/70">Learn how position sizing and stop-losses work together.</span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald">Read the guide <ArrowRight className="h-4 w-4" /></span>
            </Link>
          </Reveal>
        </div>
        {!signalsSupported && <SampleNote className="mt-6">AXERON PRIME does not currently provide trading signals or personalised investment recommendations.</SampleNote>}
      </Section>

      {/* EDUCATION */}
      <Section>
        <SectionHeading eyebrow="Education centre" title="Learn. Analyse. Trade." intro="Structured lessons and articles across Forex basics, technical and fundamental analysis, psychology and risk management." action={<ButtonLink href="/education" variant="secondary">Explore Learning Resources <ArrowRight className="h-4 w-4" /></ButtonLink>} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 80} className="h-full"><ArticleCard article={a} /></Reveal>
          ))}
        </div>
        <div id="pathway" className="hero-bg relative mt-14 overflow-hidden rounded-3xl p-8 text-white md:p-12">
          <div className="grid-overlay absolute inset-0" aria-hidden />
          <div className="relative grid gap-10 lg:grid-cols-[.8fr_2fr]">
            <div>
              <p className="eyebrow text-emerald">Featured pathway</p>
              <h3 className="mt-3 font-display text-3xl font-extrabold">The Beginner&apos;s Learning Pathway</h3>
              <p className="mt-3 text-white/65">Six steps from your first lesson to your first practice trade on a demo account.</p>
              <ButtonLink href="/education/what-is-forex-trading" className="mt-6">Start step 1 <ArrowRight className="h-4 w-4" /></ButtonLink>
            </div>
            <Pathway />
          </div>
        </div>
      </Section>

      {/* TRUST */}
      <Section tone="surface" id="trust">
        <SectionHeading eyebrow="Why traders trust us" title="Built Around What Traders Need." intro="We believe trust is earned through transparency. Here is exactly where we stand." align="center" />
        {verifiedStats.length > 0 && (
          <div className="mb-12 grid grid-cols-2 gap-6 md:grid-cols-5">
            {verifiedStats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-4xl font-extrabold text-navy"><CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} /></p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        )}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: "Regulatory information", text: regulatory.isRegulated ? "Authorised and regulated — see full licence details." : "We are pre-launch and not yet licensed. We will never imply otherwise — current status is published openly.", href: "/legal/regulatory", cta: "View regulatory status" },
            { icon: Lock, title: "Security", text: "Encrypted connections (TLS), hashed credentials, signed sessions and strict access controls protect your data.", href: "/about#security", cta: "How we protect you" },
            { icon: Eye, title: "Transparent policies", text: "Costs, risks and terms are written in plain English and available before you sign up.", href: "/accounts#pricing", cta: "See trading costs" },
            { icon: FileText, title: "Client money & disclosures", text: "Read our risk disclosure, terms and privacy policy — all in one place.", href: "/legal", cta: "Legal documents" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 70} className="h-full">
              <Link href={c.href} className="card card-hover group flex h-full flex-col p-7">
                <c.icon className="h-7 w-7 text-emerald-700" aria-hidden />
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">{c.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </Reveal>
          ))}
        </div>
        {verifiedCerts.length > 0 && (
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {verifiedCerts.map((c) => <li key={c.name} className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-line">{c.name} · {c.issuer}</li>)}
          </ul>
        )}
        {verifiedStats.length === 0 && (
          <SampleNote className="mx-auto mt-8 max-w-2xl justify-center text-center">
            Company statistics, certifications and awards will be shown here only once independently verified.
          </SampleNote>
        )}
      </Section>

      {/* CTA */}
      <section className="bg-white py-20 md:py-28">
        <div className="container">
          <div className="hero-bg relative overflow-hidden rounded-[2rem] px-8 py-14 text-white md:px-16 md:py-20">
            <div className="grid-overlay absolute inset-0" aria-hidden />
            <div className="relative grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
              <Reveal>
                <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">Your Trading Journey Starts Here.</h2>
                <p className="mt-5 max-w-lg text-lg text-white/70">Discover global financial markets and explore trading tools built to support your trading journey.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={portal.signupUrl} size="lg">Open Live Account</ButtonLink>
                  <ButtonLink href={portal.signupUrl} variant="outline-light" size="lg">Try Free Demo</ButtonLink>
                </div>
                <p className="mt-6 text-xs text-white/45">Live accounts are subject to eligibility, identity verification and approval.</p>
              </Reveal>
              <Reveal delay={120} className="hidden md:block"><HeroDashboard /></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Section id="faq" tone="surface">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="h-fit lg:sticky lg:top-28"><SectionHeading eyebrow="FAQ" title="Frequently asked questions" intro={<>Can&apos;t find what you need? <Link href="/contact" className="font-semibold text-emerald-700 underline">Contact our team</Link>.</>} /></div>
          <Reveal><Accordion items={homeFaqs} /></Reveal>
        </div>
      </Section>
    </>
  );
}
