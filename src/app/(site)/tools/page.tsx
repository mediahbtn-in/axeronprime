import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ToolIcon } from "@/components/shared/ToolIcon";
import { SampleNote } from "@/components/ui/Badge";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { signalsSupported, tools } from "@/content/tools";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trading Tools — Forex Calculators & Economic Calendar",
  description: "Free Forex trading tools: pip calculator, position size calculator, margin calculator, profit & loss calculator, currency converter, economic calendar and market analysis.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <>
      <PageHero eyebrow="Trading tools" title="Make Better-Informed Trading Decisions." intro="Plan every trade with free calculators and research tools. No account needed." crumbs={[{ name: "Tools", path: "/tools" }]} />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 70} className="h-full">
              <Link href={`/tools/${t.slug}`} className="card card-hover group flex h-full flex-col p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-emerald transition group-hover:bg-emerald group-hover:text-white"><ToolIcon name={t.icon} className="h-5 w-5" /></span>
                <h2 className="mt-5 font-display text-xl font-bold text-ink">{t.name}</h2>
                <p className="mt-2 flex-1 text-muted">{t.description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-emerald-700">Open {t.name.toLowerCase()} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </Reveal>
          ))}
        </div>
        {!signalsSupported && <SampleNote className="mt-8">Trading signals are not offered. Tools provide calculations and general information only and are not investment advice.</SampleNote>}
      </Section>
    </>
  );
}
