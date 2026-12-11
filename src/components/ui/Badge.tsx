import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function Badge({ children, tone = "neutral", className }: { children: ReactNode; tone?: "neutral" | "green" | "red" | "gold" | "dark" | "amber"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        tone === "neutral" && "bg-surface text-muted ring-1 ring-line",
        tone === "green" && "bg-emerald-soft text-emerald-700",
        tone === "red" && "bg-red-50 text-loss",
        tone === "gold" && "bg-amber-50 text-gold-dark ring-1 ring-gold/30",
        tone === "amber" && "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
        tone === "dark" && "bg-white/10 text-white/80 ring-1 ring-white/15",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Standard label for any placeholder / illustrative content. */
export function SampleNote({ children, className, tone = "light" }: { children: ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <p className={cn("flex items-start gap-2 text-xs leading-relaxed", tone === "dark" ? "text-white/55" : "text-muted", className)}>
      <Info className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
