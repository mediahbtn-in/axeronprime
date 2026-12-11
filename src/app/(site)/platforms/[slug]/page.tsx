import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Minus } from "lucide-react";
import { DeviceMockups } from "@/components/shared/DeviceMockups";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { compareFeatures, getPlatform, platforms } from "@/content/platforms";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return platforms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPlatform((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.name} Trading Platform`, description: `${p.description} Available on ${p.devices.join(", ")} with AXERON PRIME.`, path: `/platforms/${p.slug}` });
}

export default async function PlatformPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPlatform((await params).slug);
  if (!p) notFound();
  const others = platforms.filter((x) => x.slug !== p.slug);
  return (
    <>
      <PageHero eyebrow={`Platform · ${p.vendor}`} title={p.name} intro={p.description} crumbs={[{ name: "Platforms", path: "/platforms" }, { name: p.name, path: `/platforms/${p.slug}` }]} aside={<DeviceMockups />}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/register?type=demo&platform=${p.slug}`} size="lg">Try {p.short} on demo</ButtonLink>
          <ButtonLink href={`/register?type=live&platform=${p.slug}`} variant="outline-light" size="lg">Open live account</ButtonLink>
        </div>
      </PageHero>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink">Why trade on {p.name}?</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{p.longDescription}</p>
            <p className="mt-4 text-muted"><strong className="text-ink">Best for:</strong> {p.bestFor}.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => <li key={f} className="flex gap-3 rounded-xl bg-surface p-4"><Check className="h-5 w-5 shrink-0 text-emerald" aria-hidden />{f}</li>)}
            </ul>
            <h2 className="mt-12 font-display text-2xl font-extrabold text-ink">How to get started</h2>
            <ol className="mt-5 grid gap-3">
              {["Register for a demo or live account", `Select ${p.name} as your platform in the client dashboard`, p.devices.includes("Web") ? "Log in via web, or download the desktop / mobile app" : "Download the app for your device", "Log in with the credentials issued in your dashboard"].map((s, i) => (
                <li key={s} className="flex gap-4"><span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span><span className="pt-0.5">{s}</span></li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted">Platform credentials and download links are provided in your secure client dashboard after registration.</p>
          </div>
          <aside className="card h-fit overflow-hidden">
            <h2 className="border-b border-line px-5 py-4 font-display font-bold text-ink">At a glance</h2>
            <dl className="divide-y divide-line text-sm">
              {compareFeatures.map((f) => (
                <div key={f} className="flex items-center justify-between gap-4 px-5 py-3">
                  <dt className="text-muted">{f}</dt>
                  <dd className="text-right font-semibold text-ink">{p.compare[f] === true ? <Check className="h-4 w-4 text-emerald" aria-label="Yes" /> : p.compare[f] === false ? <Minus className="h-4 w-4 text-muted" aria-label="No" /> : String(p.compare[f])}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 px-5 py-3"><dt className="text-muted">Devices</dt><dd className="text-right font-semibold text-ink">{p.devices.join(", ")}</dd></div>
            </dl>
          </aside>
        </div>
        <div className="mt-16">
          <h2 className="mb-5 font-display text-xl font-bold text-ink">Other platforms</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/platforms/${o.slug}`} className="card card-hover flex items-center justify-between p-5">
                <span className="font-semibold text-ink">{o.name}</span><ArrowRight className="h-4 w-4 text-muted" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-10 text-xs text-muted">{p.vendor !== "AXERON PRIME" && `${p.name} is a product of ${p.vendor}. `}Trademarks belong to their respective owners. Availability subject to final licensing agreements.</p>
      </Section>
    </>
  );
}
