import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pathway } from "@/content/education";
import { Reveal } from "@/components/ui/Reveal";

export function Pathway() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {pathway.map((p, i) => (
        <Reveal as="li" key={p.step} delay={i * 60}>
          <Link href={p.href} className="group flex h-full gap-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition hover:bg-white/[0.08] hover:ring-emerald/50">
            <span className="num grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald/15 font-display font-extrabold text-emerald ring-1 ring-emerald/40">{p.step}</span>
            <span>
              <span className="flex items-center gap-2 font-display font-bold text-white">
                {p.title} <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" aria-hidden />
              </span>
              <span className="mt-1 block text-sm text-white/60">{p.text}</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </ol>
  );
}
