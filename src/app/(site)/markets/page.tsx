import Link from "next/link";
import { Suspense } from "react";
import { Clock, Layers, Ruler, Scale } from "lucide-react";
import { MarketTable } from "@/components/markets/MarketTable";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { categoryLabels, instruments, type MarketCategory } from "@/content/markets";
import { getMarketSnapshot } from "@/lib/market-data";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 30;

export const metadata = pageMetadata({
  title: "Markets — Forex, Commodities, Indices, Shares & Crypto CFDs",
  description: "Search and compare instruments across Forex, gold and commodities, indices, shares and cryptocurrencies. View spreads, minimum trade sizes, leverage and trading hours.",
  path: "/markets",
});

const catInfo: Record<MarketCategory, string> = {
  forex: "Major, minor and exotic currency pairs traded around the clock, five days a week.",
  commodities: "Precious metals and energies — including gold, silver and crude oil.",
  indices: "Gain exposure to the performance of leading stock markets with a single trade.",
  shares: "CFDs on large-cap US companies. Trade rising or falling prices without owning the shares.",
  crypto: "CFDs on supported cryptocurrencies. Extremely volatile — position size carefully.",
};

export default async function MarketsPage() {
  const snapshot = await getMarketSnapshot();
  const counts = instruments.reduce<Record<string, number>>((a, i) => ((a[i.category] = (a[i.category] ?? 0) + 1), a), {});
  return (
    <>
      <PageHero
        eyebrow="Markets"
        title="Navigate Global Markets."
        intro="Explore the instruments available on AXERON PRIME. Filter by asset class, search by name or symbol, and review specifications before you trade."
        crumbs={[{ name: "Markets", path: "/markets" }]}
      />
      <Section className="!pt-14">
        <Suspense>
          <MarketTable initial={snapshot} variant="full" categories={["all", "forex", "commodities", "indices", "shares", "crypto"]} defaultCategory="all" syncUrl />
        </Suspense>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Asset classes" title="Market categories" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {(Object.keys(categoryLabels) as MarketCategory[]).map((c, i) => (
            <Reveal key={c} delay={i * 60} className="h-full">
              <Link href={c === "forex" ? "/forex" : `/markets?category=${c}`} className="card card-hover flex h-full flex-col p-6">
                <span className="num text-sm font-bold text-emerald-700">{counts[c] ?? 0} instruments listed</span>
                <h3 className="mt-2 font-display text-lg font-bold text-ink">{categoryLabels[c]}</h3>
                <p className="mt-2 text-sm text-muted">{catInfo[c]}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Specifications" title="Understanding market specifications" intro="Every instrument has its own contract terms. Here's what each specification means." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Scale, t: "Spread", d: "The difference between the bid and ask price. Spreads are variable and can widen during news events or outside main trading sessions." },
            { icon: Ruler, t: "Minimum trade size", d: "The smallest position you can open — e.g. 0.01 lots (a micro lot) for most FX pairs, or 1 share for share CFDs." },
            { icon: Layers, t: "Leverage & margin", d: "Maximum leverage varies by asset class, jurisdiction and client classification. Higher leverage means higher risk." },
            { icon: Clock, t: "Trading hours", d: "Each market follows its own session times and daily breaks. All times are shown in UTC and may change around holidays." },
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 60} className="h-full">
              <div className="card h-full p-6">
                <x.icon className="h-6 w-6 text-emerald-700" aria-hidden />
                <h3 className="mt-4 font-display font-bold text-ink">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
