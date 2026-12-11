import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { InstrumentChart } from "@/components/markets/InstrumentChart";
import { MarketSourceBadge } from "@/components/markets/MarketSourceBadge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { categoryLabels, getInstrument, instruments } from "@/content/markets";
import { getMarketSnapshot } from "@/lib/market-data";
import { pageMetadata } from "@/lib/seo";
import { cn, formatPct, formatPrice } from "@/lib/utils";

export const revalidate = 30;

export function generateStaticParams() {
  return instruments.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const inst = getInstrument(slug);
  if (!inst) return {};
  const topic = inst.slug === "xau-usd" ? "Gold Trading" : inst.category === "forex" ? `${inst.symbol} Forex Trading` : `Trade ${inst.name}`;
  return pageMetadata({
    title: `${topic} — ${inst.symbol} Spreads, Hours & Specifications`,
    description: `Trade ${inst.name} (${inst.symbol}) CFDs with AXERON PRIME. View spreads, contract size, minimum trade, leverage and trading hours. ${inst.description}`,
    path: `/markets/${inst.slug}`,
  });
}

export default async function InstrumentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const inst = getInstrument(slug);
  if (!inst) notFound();
  const snap = await getMarketSnapshot();
  const q = snap.quotes[inst.slug];
  const price = q?.bid != null && q?.ask != null ? (q.bid + q.ask) / 2 : (q?.last ?? (inst.sample.bid + inst.sample.ask) / 2);
  const up = (q?.changePct ?? 0) >= 0;
  const related = instruments.filter((i) => i.category === inst.category && i.slug !== inst.slug).slice(0, 4);
  const leverage = Math.round(1 / inst.marginRate);

  const specs: [string, string][] = [
    ["Symbol", inst.symbol],
    ["Asset class", categoryLabels[inst.category] + (inst.forexGroup ? ` (${inst.forexGroup})` : "")],
    ["Contract size", `${inst.contractSize.toLocaleString("en-US")} ${inst.contractUnit} per lot`],
    ["Pip / point size", String(inst.pipSize)],
    ["Typical spread (Standard)*", `${inst.typicalSpread} ${inst.category === "forex" ? "pips" : "points"}`],
    ["Minimum trade size", `${inst.minTrade} lot`],
    ["Max. retail leverage*", `1:${leverage} (${(inst.marginRate * 100).toFixed(2)}% margin)`],
    ["Quote currency", inst.quote],
    ["Trading hours", inst.hours],
    ["Swap / overnight financing", "Applied daily at rollover — rates shown in-platform"],
  ];

  return (
    <>
      <PageHero
        eyebrow={categoryLabels[inst.category]}
        title={<>{inst.symbol}<span className="block text-2xl font-bold text-white/60 md:text-3xl">{inst.name}</span></>}
        intro={inst.description}
        crumbs={[{ name: "Markets", path: "/markets" }, { name: inst.symbol, path: `/markets/${inst.slug}` }]}
        aside={
          <div className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/50">{q?.bid != null ? "Bid / Ask" : "Last price"}</p>
                <p className="num mt-1 font-display text-3xl font-extrabold">
                  {q?.bid != null ? <>{formatPrice(q.bid, inst.digits)} <span className="text-white/40">/</span> {formatPrice(q.ask, inst.digits)}</> : formatPrice(q?.last, inst.digits)}
                </p>
              </div>
              <span className={cn("num rounded-md px-2 py-1 text-sm font-bold", up ? "bg-emerald/15 text-emerald" : "bg-loss/15 text-loss")}>{formatPct(q?.changePct)}</span>
            </div>
            <MarketSourceBadge snapshot={snap} tone="dark" className="mt-4" />
            <div className="mt-6 grid grid-cols-2 gap-3">
              <ButtonLink href={`/register?type=demo&instrument=${inst.slug}`} variant="outline-light">Practise on demo</ButtonLink>
              <ButtonLink href={`/register?type=live&instrument=${inst.slug}`}>Trade {inst.symbol}</ButtonLink>
            </div>
          </div>
        }
      />

      <Section className="!pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <InstrumentChart slug={inst.slug} anchor={price} digits={inst.digits} label="Illustrative chart — sample data, not historical prices" />
            <div className="prose prose-slate mt-10 max-w-none prose-headings:font-display">
              <h2>How to trade {inst.symbol}</h2>
              <p>
                With AXERON PRIME you trade {inst.name} as a contract for difference (CFD). You can go long (buy) if you expect the price to rise or short (sell) if you expect it to fall, without owning the underlying asset. Because CFDs are leveraged, a small deposit controls a larger position — magnifying both profits and losses.
              </p>
              <ol>
                <li>Open a demo or live account and log in to your preferred platform.</li>
                <li>Search for <strong>{inst.symbol}</strong> and review the current spread and margin requirement.</li>
                <li>Use our <Link href="/tools/position-size-calculator">position size calculator</Link> to size your trade against your risk tolerance.</li>
                <li>Set your stop-loss and take-profit levels, then place your order.</li>
              </ol>
              <h2>What moves {inst.symbol}?</h2>
              <p>
                {inst.category === "forex" && "Currency pairs respond to interest-rate expectations, inflation and employment data, central bank communication and broader risk sentiment."}
                {inst.category === "commodities" && "Commodity prices are driven by supply and demand, the US dollar, inventories, geopolitical events and, for gold, real interest rates and safe-haven demand."}
                {inst.category === "indices" && "Indices reflect the combined performance of their constituent companies, earnings seasons, economic data and central bank policy."}
                {inst.category === "shares" && "Share prices respond to company earnings, guidance, sector trends and the wider market environment."}
                {inst.category === "crypto" && "Cryptocurrency prices are highly speculative and can be affected by regulation, adoption, liquidity and sentiment. Price moves of more than 10% in a day are not unusual."}
              </p>
            </div>
          </div>
          <aside>
            <div className="card overflow-hidden">
              <h2 className="border-b border-line px-5 py-4 font-display font-bold text-ink">Market specifications</h2>
              <dl className="divide-y divide-line text-sm">
                {specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[1fr_1.2fr] gap-3 px-5 py-3">
                    <dt className="text-muted">{k}</dt>
                    <dd className="num text-right font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-line bg-surface px-5 py-3 text-xs text-muted">*Illustrative; final terms are subject to approval and depend on account type, jurisdiction and client classification.</p>
            </div>
            <div className="mt-6 flex gap-3 rounded-2xl bg-amber-50 p-5 text-sm text-amber-900 ring-1 ring-amber-200">
              <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden />
              <p>Leveraged trading is high risk. With 1:{leverage} leverage, a {(100 / leverage).toFixed(1)}% adverse move equals the margin deposited for the position. <Link href="/legal/risk-disclosure" className="font-semibold underline">Risk disclosure</Link></p>
            </div>
            {related.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-3 font-display font-bold text-ink">Related markets</h2>
                <ul className="grid gap-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/markets/${r.slug}`} className="flex items-center justify-between rounded-xl px-4 py-3 ring-1 ring-line transition hover:bg-surface">
                        <span><span className="font-semibold text-ink">{r.symbol}</span> <span className="text-sm text-muted">{r.name}</span></span>
                        <ArrowRight className="h-4 w-4 text-muted" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}
