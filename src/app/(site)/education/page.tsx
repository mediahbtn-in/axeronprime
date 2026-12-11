import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, GraduationCap, PlayCircle } from "lucide-react";
import { EducationBrowser } from "@/components/shared/EducationBrowser";
import { Pathway } from "@/components/shared/Pathway";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { articles, categoryLabel, eduCategories, videoLessons } from "@/content/education";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Forex Education Centre — Learn to Trade Forex",
  description: "Free Forex education: beginner courses, technical and fundamental analysis, trading psychology, risk management and advanced strategies.",
  path: "/education",
});

export default function EducationPage() {
  const courses = eduCategories.map((c) => ({ ...c, lessons: articles.filter((a) => a.category === c.id) }));
  return (
    <>
      <PageHero eyebrow="Education centre" title="Learn. Analyse. Trade." intro="Clear, practical lessons for every stage — from your first currency pair to advanced multi-timeframe analysis." crumbs={[{ name: "Education", path: "/education" }]} />

      <section id="pathway" className="bg-midnight py-20 text-white">
        <div className="container">
          <SectionHeading tone="dark" eyebrow="Beginner's pathway" title="Six steps to your first demo trade" intro="Follow the structured pathway in order — each step links to a lesson." />
          <Pathway />
        </div>
      </section>

      <Section id="courses">
        <SectionHeading eyebrow="Courses" title="Beginner courses & learning tracks" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 70} className="h-full">
              <Link href={`/education?category=${c.id}#library`} className="card card-hover flex h-full flex-col p-7">
                <GraduationCap className="h-6 w-6 text-emerald-700" aria-hidden />
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{c.label}</h3>
                <p className="mt-1.5 flex-1 text-sm text-muted">{c.description}</p>
                <p className="num mt-5 text-sm font-semibold text-emerald-700">{c.lessons.length} {c.lessons.length === 1 ? "lesson" : "lessons"} · {c.lessons.reduce((s, a) => s + a.minutes, 0)} min</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="surface" id="library">
        <SectionHeading eyebrow="Library" title="Articles, tutorials & market insights" />
        <Suspense><EducationBrowser /></Suspense>
      </Section>

      <Section id="videos">
        <SectionHeading eyebrow="Video lessons" title="Video lessons" intro="Our video series is in production. Each lesson will accompany the written course material." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videoLessons.map((v) => (
            <div key={v.title} className="card overflow-hidden">
              <div className="hero-bg grid aspect-video place-items-center"><PlayCircle className="h-12 w-12 text-white/40" aria-hidden /></div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">{categoryLabel(v.category)}</p>
                <h3 className="mt-2 font-display font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-xs text-muted">{v.minutes} min · <span className="font-semibold text-amber-700">Coming soon</span></p>
              </div>
            </div>
          ))}
        </div>
        <Link href="/contact?topic=general" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-emerald-700">Request a topic for our video series <ArrowRight className="h-4 w-4" /></Link>
      </Section>
    </>
  );
}
