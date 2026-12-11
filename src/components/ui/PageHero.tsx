import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export function PageHero({ eyebrow, title, intro, crumbs, children, aside }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; crumbs?: { name: string; path: string }[]; children?: ReactNode; aside?: ReactNode }) {
  const trail = crumbs ? [{ name: "Home", path: "/" }, ...crumbs] : null;
  return (
    <section className="hero-bg relative overflow-hidden pb-16 pt-32 text-white md:pb-24 md:pt-40">
      <div className="grid-overlay pointer-events-none absolute inset-0" aria-hidden />
      <div className="container relative">
        {trail && (
          <>
            <JsonLd data={breadcrumbJsonLd(trail)} />
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
                {trail.map((c, i) => (
                  <li key={c.path} className="flex items-center gap-1.5">
                    {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
                    {i < trail.length - 1 ? (
                      <Link href={c.path} className="inline-block py-1.5 hover:text-white">{c.name}</Link>
                    ) : (
                      <span aria-current="page" className="text-white/85">{c.name}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </>
        )}
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] [&>*]:min-w-0" : ""}>
          <div className="max-w-3xl animate-fadeUp">
            {eyebrow && <p className="eyebrow mb-5 text-emerald">{eyebrow}</p>}
            <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl md:leading-[1.04]">{title}</h1>
            {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>}
            {children && <div className="mt-9">{children}</div>}
          </div>
          {aside && <div className="animate-fadeUp [animation-delay:150ms]">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
