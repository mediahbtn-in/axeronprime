import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { legalDocs } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Legal & Risk Disclosures", description: "AXERON PRIME legal documents: risk disclosure, terms & conditions, privacy policy, cookie policy and regulatory information.", path: "/legal" });

export default function LegalIndex() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Legal & Risk Disclosures" intro="Everything you should read before using our services, in one place." crumbs={[{ name: "Legal", path: "/legal" }]} />
      <Section className="!pt-14">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {legalDocs.map((d) => (
            <Link key={d.slug} href={`/legal/${d.slug}`} className="card card-hover group flex flex-col p-7">
              <FileText className="h-6 w-6 text-emerald-700" aria-hidden />
              <h2 className="mt-4 font-display text-xl font-bold text-ink">{d.title}</h2>
              <p className="mt-2 flex-1 text-sm text-muted">{d.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">Read document <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
