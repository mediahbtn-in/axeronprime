import Link from "next/link";
import { Clock } from "lucide-react";
import { categoryLabel, type Article } from "@/content/education";
import { formatDate } from "@/lib/utils";

/** Generated, lightweight SVG cover — no image download required. */
export function ArticleCover({ article, className }: { article: Article; className?: string }) {
  const h = article.hue;
  const pts = Array.from({ length: 12 }, (_, i) => 70 - Math.sin(i * 0.9 + h) * 18 - i * 3.2);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${i * 30} ${p.toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 330 140" className={className} role="img" aria-label={`Cover illustration for ${article.title}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`c${article.slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#142B45" />
          <stop offset="1" stopColor={`hsl(${(h + 170) % 360} 45% 22%)`} />
        </linearGradient>
      </defs>
      <rect width="330" height="140" fill={`url(#c${article.slug})`} />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1="0" x2="330" y1={20 + i * 18} y2={20 + i * 18} stroke="rgba(255,255,255,.05)" />
      ))}
      <path d={`${d} L330 140 L0 140Z`} fill="rgba(0,184,138,.18)" />
      <path d={d} fill="none" stroke="#00B88A" strokeWidth="2" />
      <circle cx="330" cy={pts[11]} r="4" fill="#D9A93A" />
    </svg>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link href={`/education/${article.slug}`} className="flex h-full flex-col">
        <ArticleCover article={article} className="aspect-[33/14] w-full" />
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-emerald-700">{categoryLabel(article.category)}</span>
            <span className="text-line">•</span>
            <span className="text-muted">{article.level}</span>
          </div>
          <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink group-hover:text-emerald-700">{article.title}</h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
          <div className="mt-5 flex items-center gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden /> {article.minutes} min read</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </div>
        </div>
      </Link>
    </article>
  );
}
