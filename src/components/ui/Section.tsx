import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({ id, tone = "white", className, children }: { id?: string; tone?: "white" | "surface" | "dark"; className?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 py-20 md:py-28",
        tone === "surface" && "bg-surface",
        tone === "dark" && "bg-midnight text-white",
        className,
      )}
    >
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", action, as: Tag = "h2" }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; align?: "left" | "center"; tone?: "light" | "dark"; action?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <Reveal className={cn("mb-12 flex flex-col gap-6 md:mb-14", align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between")}>
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className={cn("eyebrow mb-4", tone === "dark" && "text-emerald")}>{eyebrow}</p>}
        <Tag className={cn("font-display text-3xl font-extrabold tracking-tight md:text-[2.75rem] md:leading-[1.08]", tone === "dark" ? "text-white" : "text-ink")}>{title}</Tag>
        {intro && <p className={cn("mt-5 text-lg leading-relaxed", tone === "dark" ? "text-white/70" : "text-muted")}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
