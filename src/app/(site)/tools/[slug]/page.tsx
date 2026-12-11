import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ToolIcon } from "@/components/shared/ToolIcon";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { CurrencyConverter } from "@/components/tools/CurrencyConverter";
import { EconomicCalendar } from "@/components/tools/EconomicCalendar";
import { MarginCalculator } from "@/components/tools/MarginCalculator";
import { PipCalculator } from "@/components/tools/PipCalculator";
import { PositionSizeCalculator } from "@/components/tools/PositionSizeCalculator";
import { TradingCalculator } from "@/components/tools/TradingCalculator";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { articles } from "@/content/education";
import { tools, type ToolSlug } from "@/content/tools";
import { getMarketSnapshot } from "@/lib/market-data";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const revalidate = 60;

const seo: Record<ToolSlug, { title: string; description: string; h1: string; intro: string; explainer: { h: string; p: string }[] }> = {
  "pip-calculator": {
    title: "Forex Pip Calculator — Pip Value in Your Account Currency",
    description: "Free Forex pip calculator. Calculate the value of a pip for any currency pair, lot size and account currency.",
    h1: "Pip Calculator",
    intro: "Calculate the value of one pip for your position size, converted into your account currency.",
    explainer: [
      { h: "How pip value is calculated", p: "Pip value = pip size × contract size × lots, converted from the quote currency into your account currency. For EUR/USD, one standard lot has a pip value of USD 10." },
      { h: "Why it matters", p: "Knowing your pip value lets you translate a stop-loss distance into a money amount, which is essential for consistent risk management." },
    ],
  },
  "position-size-calculator": {
    title: "Position Size Calculator — Forex Lot Size by Risk",
    description: "Calculate the right Forex position size from your account balance, risk percentage and stop-loss distance.",
    h1: "Position Size Calculator",
    intro: "Work out how many lots to trade so that, if your stop-loss is hit, you lose no more than your chosen percentage.",
    explainer: [
      { h: "The formula", p: "Position size = (balance × risk %) ÷ (stop-loss in pips × pip value per lot). Sizing by risk keeps losses consistent regardless of stop distance." },
      { h: "Remember", p: "Stop-loss orders are not guaranteed. During fast markets or price gaps your position may close at a worse price than requested." },
    ],
  },
  "margin-calculator": {
    title: "Margin Calculator — Forex & CFD Margin Requirements",
    description: "Calculate the margin required to open a Forex or CFD position for any instrument, lot size and leverage.",
    h1: "Margin Calculator",
    intro: "Calculate how much margin you need to open a position, based on instrument, size and leverage.",
    explainer: [
      { h: "How margin works", p: "Required margin = position value ÷ leverage. With 1:30 leverage, you need 3.33% of the position value as margin." },
      { h: "Margin calls and close-outs", p: "If your equity falls below the required margin level, you may receive a margin call and positions may be closed automatically." },
    ],
  },
  "trading-calculator": {
    title: "Profit & Loss Calculator — Forex Trading Calculator",
    description: "Estimate the profit or loss of a Forex or CFD trade from open price, close price, direction and position size.",
    h1: "Profit & Loss Calculator",
    intro: "Estimate the outcome of a trade in your account currency before you place it.",
    explainer: [
      { h: "How it works", p: "P/L = (close − open) × contract size × lots for a buy (reversed for a sell), converted into your account currency." },
      { h: "Costs not included", p: "Spread, commission and swap costs reduce your result. Check them in the platform before trading." },
    ],
  },
  "currency-converter": {
    title: "Currency Converter — Major Currency Exchange Rates",
    description: "Convert between major currencies using reference exchange rates.",
    h1: "Currency Converter",
    intro: "Convert amounts between major currencies using reference rates.",
    explainer: [{ h: "About these rates", p: "Rates are indicative reference rates for information only and are not the rates at which you can trade." }],
  },
  "economic-calendar": {
    title: "Economic Calendar — Forex News & Market Events",
    description: "Track scheduled economic releases by currency and impact, with previous, forecast and actual values.",
    h1: "Economic Calendar",
    intro: "Track scheduled economic releases that can move currency markets, filtered by day, currency and impact.",
    explainer: [
      { h: "Reading the calendar", p: "When an actual figure differs from the forecast, prices can move sharply. High-impact events often bring wider spreads and slippage." },
    ],
  },
  "market-analysis": {
    title: "Forex Market Analysis & Insights",
    description: "Educational market analysis frameworks and insights from AXERON PRIME. General commentary, not investment advice.",
    h1: "Market Analysis",
    intro: "Educational commentary and frameworks to help you think about the markets. General information only — not investment advice.",
    explainer: [],
  },
};

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = seo[(await params).slug as ToolSlug];
  if (!s) return {};
  return pageMetadata({ title: s.title, description: s.description, path: `/tools/${(await params).slug}` });
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug as ToolSlug;
  const s = seo[slug];
  if (!s) notFound();
  const snap = await getMarketSnapshot();
  const props = { quotes: snap.quotes, source: snap.source };

  let body: React.ReactNode;
  switch (slug) {
    case "pip-calculator": body = <PipCalculator {...props} />; break;
    case "position-size-calculator": body = <PositionSizeCalculator {...props} />; break;
    case "margin-calculator": body = <MarginCalculator {...props} />; break;
    case "trading-calculator": body = <TradingCalculator {...props} />; break;
    case "currency-converter": body = <CurrencyConverter {...props} />; break;
    case "economic-calendar": body = <EconomicCalendar />; break;
    case "market-analysis": body = <MarketAnalysis />; break;
  }

  return (
    <>
      <PageHero eyebrow="Trading tools" title={s.h1} intro={s.intro} crumbs={[{ name: "Tools", path: "/tools" }, { name: s.h1, path: `/tools/${slug}` }]} />
      <Section className="!pt-14">
        <div className="grid gap-10 xl:grid-cols-[1fr_260px] [&>*]:min-w-0">
          <div>
            {body}
            {s.explainer.length > 0 && (
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                {s.explainer.map((e) => (
                  <div key={e.h} className="rounded-2xl bg-surface p-6">
                    <h2 className="font-display text-lg font-bold text-ink">{e.h}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{e.p}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <nav aria-label="Other tools" className="h-fit xl:sticky xl:top-28">
            <p className="eyebrow mb-3 text-muted">All tools</p>
            <ul className="grid gap-1">
              {tools.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} aria-current={t.slug === slug ? "page" : undefined} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition", t.slug === slug ? "bg-navy text-white" : "text-ink hover:bg-surface")}>
                    <ToolIcon name={t.icon} className="h-4 w-4" /> {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </>
  );
}

function MarketAnalysis() {
  const insights = articles.filter((a) => a.format === "Market insight" || a.category === "fundamental-analysis");
  return (
    <div>
      <div className="rounded-2xl bg-amber-50 p-5 text-sm text-amber-900 ring-1 ring-amber-200">
        Market analysis published by AXERON PRIME is general commentary for educational purposes. It does not consider your personal circumstances and is not a recommendation to buy or sell any instrument. Past performance is not a reliable indicator of future results.
      </div>
      <h2 className="mt-10 font-display text-2xl font-extrabold text-ink">Analysis frameworks & insights</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {insights.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          ["Economic calendar", "/tools/economic-calendar", "See which scheduled events could drive volatility this week."],
          ["Technical analysis", "/education?category=technical-analysis", "Learn the chart-reading skills our frameworks rely on."],
          ["Risk management", "/education?category=risk-management", "Turn any view into a sized, risk-defined plan."],
        ].map(([t, h, d]) => (
          <Link key={t} href={h} className="card card-hover p-6">
            <h3 className="flex items-center justify-between font-display font-bold text-ink">{t}<ArrowRight className="h-4 w-4 text-emerald-700" aria-hidden /></h3>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
