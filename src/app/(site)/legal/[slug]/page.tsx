import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getLegalDoc, legalDocs } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { cn, formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const d = getLegalDoc((await params).slug);
  return d ? pageMetadata({ title: d.title, description: d.summary, path: `/legal/${d.slug}` }) : {};
}

export default async function LegalDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = getLegalDoc((await params).slug);
  if (!d) notFound();
  return (
    <>
      <PageHero eyebrow="Legal" title={d.title} intro={d.summary} crumbs={[{ name: "Legal", path: "/legal" }, { name: d.title, path: `/legal/${d.slug}` }]} />
      <Section className="!pt-14">
        <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
          <nav aria-label="Legal documents" className="h-fit lg:sticky lg:top-28">
            <ul className="grid gap-1">
              {legalDocs.map((x) => (
                <li key={x.slug}><Link href={`/legal/${x.slug}`} aria-current={x.slug === d.slug ? "page" : undefined} className={cn("block rounded-lg px-3 py-2 text-sm font-semibold", x.slug === d.slug ? "bg-navy text-white" : "text-ink hover:bg-surface")}>{x.title}</Link></li>
              ))}
            </ul>
            <p className="mt-6 px-3 text-xs font-semibold uppercase tracking-wider text-muted">On this page</p>
            <ul className="mt-2 grid gap-1 px-3 text-sm">
              {d.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="inline-block py-1 text-muted hover:text-emerald-700">{s.heading}</a></li>)}
            </ul>
          </nav>
          <article className="max-w-3xl">
            <div className="mb-8 rounded-xl bg-amber-50 px-5 py-4 text-sm text-amber-900 ring-1 ring-amber-200">
              <strong>Draft template.</strong> This document is a pre-launch template and must be reviewed by qualified legal counsel for the operating entity and jurisdiction before it takes effect. Bracketed text indicates information to be completed.
            </div>
            <p className="text-sm text-muted">Last updated: <time dateTime={d.updated}>{formatDate(d.updated)}</time></p>
            <div className="prose prose-slate mt-6 max-w-none prose-headings:font-display prose-headings:font-extrabold">
              {d.sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2>{s.heading}</h2>
                  {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                  {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                </section>
              ))}
            </div>
          </article>
        </div>
      </Section>
    </>
  );
}
