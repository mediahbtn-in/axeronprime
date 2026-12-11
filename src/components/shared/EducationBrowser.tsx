"use client";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { articles, eduCategories, type EduCategory } from "@/content/education";
import { cn } from "@/lib/utils";
import { ArticleCard } from "./ArticleCard";

const LEVELS = ["All levels", "Beginner", "Intermediate", "Advanced"] as const;
const FORMATS = ["All formats", "Course lesson", "Tutorial", "Article", "Market insight"] as const;

export function EducationBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("category") as EduCategory | null;
  const [cat, setCat] = useState<EduCategory | "all">(initial && eduCategories.some((c) => c.id === initial) ? initial : "all");
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All levels");
  const [format, setFormat] = useState<(typeof FORMATS)[number]>("All formats");

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (cat === "all" || a.category === cat) &&
        (level === "All levels" || a.level === level) &&
        (format === "All formats" || a.format === format) &&
        (!t || a.title.toLowerCase().includes(t) || a.excerpt.toLowerCase().includes(t) || a.sections.some((s) => s.body.join(" ").toLowerCase().includes(t))),
    );
  }, [cat, q, level, format]);

  const pick = (c: EduCategory | "all") => {
    setCat(c);
    const sp = new URLSearchParams(params.toString());
    if (c === "all") sp.delete("category"); else sp.set("category", c);
    router.replace(`?${sp.toString()}#library`, { scroll: false });
  };

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block lg:w-96">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" className="input pl-9" placeholder="Search articles, e.g. leverage, RSI, pips" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="edu-level">Level</label>
          <select id="edu-level" className="input w-auto" value={level} onChange={(e) => setLevel(e.target.value as typeof level)}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select>
          <label className="sr-only" htmlFor="edu-format">Format</label>
          <select id="edu-format" className="input w-auto" value={format} onChange={(e) => setFormat(e.target.value as typeof format)}>{FORMATS.map((l) => <option key={l}>{l}</option>)}</select>
        </div>
      </div>
      <div role="tablist" aria-label="Categories" className="mt-5 flex gap-1 overflow-x-auto pb-1">
        {[{ id: "all" as const, label: "All topics" }, ...eduCategories].map((c) => (
          <button key={c.id} role="tab" type="button" aria-selected={cat === c.id} onClick={() => pick(c.id)} className={cn("whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition", cat === c.id ? "bg-navy text-white" : "text-muted hover:bg-surface hover:text-ink")}>{c.label}</button>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">{list.length} {list.length === 1 ? "resource" : "resources"}</p>
      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
      {list.length === 0 && <p className="mt-6 rounded-2xl bg-surface p-10 text-center text-muted">No resources match your search. Try a different term or category.</p>}
    </div>
  );
}
