import { portal } from "@/content/portal";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { DeviceMockups } from "@/components/shared/DeviceMockups";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { compareFeatures, platforms } from "@/content/platforms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trading Platforms — MetaTrader 4, MetaTrader 5, TradingView & cTrader",
  description: "Compare AXERON PRIME trading platforms: MetaTrader 4, MetaTrader 5, TradingView, cTrader and Axeron WebTrader. Desktop, web and mobile, advanced charting and automated trading.",
  path: "/platforms",
});

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="mx-auto h-5 w-5 text-emerald" aria-label="Yes" />;
  if (v === false) return <Minus className="mx-auto h-5 w-5 text-line" aria-label="No" />;
  return <span className="text-sm text-ink">{v}</span>;
}

export default function PlatformsPage() {
  return (
    <>
      <PageHero
        eyebrow="Trading platforms"
        title="Powerful Platforms. Smarter Trading."
        intro="Choose the platform that matches how you trade — from MetaTrader's Expert Advisors to TradingView's charts and cTrader's depth of market."
        crumbs={[{ name: "Platforms", path: "/platforms" }]}
        aside={<DeviceMockups />}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#compare" size="lg">Compare platforms</ButtonLink>
          <ButtonLink href={portal.signupUrl} variant="outline-light" size="lg">Try on demo</ButtonLink>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80} className="h-full">
              <article className="card card-hover flex h-full flex-col p-8">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy font-display text-xs font-extrabold text-white">{p.short.slice(0, 3).toUpperCase()}</span>
                  <div><h2 className="font-display text-xl font-bold text-ink">{p.name}</h2><p className="text-xs text-muted">by {p.vendor}</p></div>
                </div>
                <p className="mt-5 text-muted">{p.description}</p>
                <ul className="mt-5 grid flex-1 content-start gap-2 text-sm">
                  {p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" aria-hidden />{f}</li>)}
                </ul>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {p.devices.map((d) => <span key={d} className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-muted ring-1 ring-line">{d}</span>)}
                </div>
                <Link href={`/platforms/${p.slug}`} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-emerald-700">Learn more <span className="sr-only">about {p.name}</span><ArrowRight className="h-4 w-4" aria-hidden /></Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="surface" id="compare">
        <SectionHeading eyebrow="Comparison" title="Compare trading platforms" intro="Feature availability based on vendor specifications; final availability is confirmed at account opening." />
        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line shadow-card">
          <div className="overflow-x-auto">
            <table className="data-table">
              <caption className="sr-only">Trading platform comparison</caption>
              <thead className="bg-surface/60">
                <tr>
                  <th scope="col">Feature</th>
                  {platforms.map((p) => <th key={p.slug} scope="col" className="text-center">{p.short}</th>)}
                </tr>
              </thead>
              <tbody>
                {compareFeatures.map((f) => (
                  <tr key={f}>
                    <th scope="row" className="px-4 py-4 text-left font-semibold text-ink">{f}</th>
                    {platforms.map((p) => <td key={p.slug} className="whitespace-normal text-center"><Cell v={p.compare[f]} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>
    </>
  );
}
