import type { Metadata } from "next";
import { SITE_URL, company } from "@/content/site";

export function pageMetadata({ title, description, path, noindex }: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = new URL(path, SITE_URL).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${company.brand}`, description, url, siteName: company.brand, type: "website", locale: "en_GB" },
    twitter: { card: "summary_large_image", title: `${title} | ${company.brand}`, description },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: new URL(it.path, SITE_URL).toString() })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.brand,
    url: SITE_URL,
    logo: new URL("/brand/axeron-prime-mark.svg", SITE_URL).toString(),
    email: company.supportEmail,
    slogan: company.tagline,
  };
}
