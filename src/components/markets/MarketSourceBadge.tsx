import { cn } from "@/lib/utils";
import type { MarketSnapshot } from "@/lib/market-types";

export function MarketSourceBadge({ snapshot, tone = "light", className }: { snapshot: Pick<MarketSnapshot, "source" | "provider" | "asOf" | "notice">; tone?: "light" | "dark"; className?: string }) {
  const sample = snapshot.source === "sample";
  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-xs", tone === "dark" ? "text-white/60" : "text-muted", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-bold uppercase tracking-wider",
          sample ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200" : "bg-emerald-soft text-emerald-700",
        )}
      >
        <span className={cn("h-1.5 w-1.5 rounded-full", sample ? "bg-amber-500" : "animate-pulse bg-emerald")} />
        {sample ? "Sample data" : snapshot.source === "live" ? "Live" : "Delayed"}
      </span>
      <span>{snapshot.notice}</span>
      {!sample && (
        <span className="num">
          Source: {snapshot.provider} · Updated {new Date(snapshot.asOf).toLocaleString("en-GB", { timeZone: "UTC", hour: "2-digit", minute: "2-digit", second: "2-digit", day: "numeric", month: "short" })} UTC
        </span>
      )}
    </div>
  );
}
