import type { MetadataRoute } from "next";
import { articles } from "@/content/education";
import { legalDocs } from "@/content/legal";
import { instruments } from "@/content/markets";
import { platforms } from "@/content/platforms";
import { SITE_URL } from "@/content/site";
import { tools } from "@/content/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority = 0.6, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly") => ({ url: new URL(p, SITE_URL).toString(), lastModified: new Date(), changeFrequency, priority });
  return [
    u("/", 1, "daily"),
    ...["/forex", "/markets", "/platforms", "/accounts", "/tools", "/education"].map((p) => u(p, 0.9)),
    ...["/about", "/contact", "/register", "/legal"].map((p) => u(p, 0.6, "monthly")),
    ...instruments.map((i) => u(`/markets/${i.slug}`, 0.7, "daily")),
    ...platforms.map((p) => u(`/platforms/${p.slug}`, 0.7)),
    ...tools.map((t) => u(`/tools/${t.slug}`, 0.7)),
    ...articles.map((a) => ({ ...u(`/education/${a.slug}`, 0.7, "monthly"), lastModified: new Date(a.date) })),
    ...legalDocs.map((d) => ({ ...u(`/legal/${d.slug}`, 0.4, "monthly"), lastModified: new Date(d.updated) })),
  ];
}
