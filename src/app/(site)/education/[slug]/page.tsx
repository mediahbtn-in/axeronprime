import { portal } from "@/content/portal";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { ArticleCard, ArticleCover } from "@/components/shared/ArticleCard";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { articles, categoryLabel, getArticle } from "@/content/education";
import { SITE_URL, company } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

const linkify: [RegExp, string][] = [
  [/Pip Calculator/, "/tools/pip-calculator"],
  [/Position Size Calculator/, "/tools/position-size-calculator"],
  [/Margin Calculator/, "/tools/margin-calculator"],
  [/Economic Calendar/, "/tools/economic-calendar"],
];

function Para({ text }: { text: string }) {
  for (const [re, href] of linkify) {
    const m = text.match(re);
    if (m && m.index != null) {
      return <p>{text.slice(0, m.index)}<Link href={href}>{m[0]}</Link>{text.slice(m.index + m[0].length)}</p>;
    }
  }
  return <p>{text}</p>;
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.excerpt, path: `/education/${a.slug}` });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const idx = articles.indexOf(a);
  const next = articles[idx + 1];
  const prev = articles[idx - 1];
  const related = articles.filter((x) => x.category === a.category && x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, datePublished: a.date, dateModified: a.date, author: { "@type": "Organization", name: company.brand }, publisher: { "@type": "Organization", name: company.brand, logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/axeron-prime-mark.png` } }, mainEntityOfPage: `${SITE_URL}/education/${a.slug}` }} />
      <PageHero eyebrow={categoryLabel(a.category)} title={a.title} intro={a.excerpt} crumbs={[{ name: "Education", path: "/education" }, { name: a.title, path: `/education/${a.slug}` }]}>
        <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
          <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white/85">{a.level}</span>
          <span>{a.format}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden />{a.minutes} min read</span>
          <time dateTime={a.date}>{formatDate(a.date)}</time>
        </div>
      </PageHero>
      <Section className="!pt-14">
        <div className="mx-auto max-w-3xl">
          <ArticleCover article={a} className="mb-10 aspect-[33/12] w-full rounded-2xl" />
          <article className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:font-extrabold prose-a:text-emerald-700">
            {a.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body.map((p) => <Para key={p} text={p} />)}
                {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}
          </article>
          <div className="mt-12 rounded-2xl bg-surface p-6 text-sm text-muted">
            This content is for educational purposes only and does not constitute investment advice. Leveraged trading carries a high risk of loss. <Link href="/legal/risk-disclosure" className="font-semibold text-emerald-700 underline">Read our risk disclosure</Link>.
          </div>
          <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row">
            {prev ? <Link href={`/education/${prev.slug}`} className="inline-flex items-center gap-2 font-semibold text-ink hover:text-emerald-700"><ArrowLeft className="h-4 w-4" /> {prev.title}</Link> : <span />}
            {next && <Link href={`/education/${next.slug}`} className="inline-flex items-center gap-2 text-right font-semibold text-ink hover:text-emerald-700">{next.title} <ArrowRight className="h-4 w-4" /></Link>}
          </div>
          <div className="hero-bg mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl p-8 text-white md:flex-row md:items-center">
            <div><p className="font-display text-xl font-bold">Put it into practice — risk free.</p><p className="mt-1 text-white/65">Open a demo account with virtual funds.</p></div>
            <ButtonLink href={portal.signupUrl}>Open Demo Account</ButtonLink>
          </div>
        </div>
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-6 font-display text-2xl font-extrabold text-ink">Related lessons</h2>
            <div className="grid gap-6 md:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} article={r} />)}</div>
          </div>
        )}
      </Section>
    </>
  );
}
