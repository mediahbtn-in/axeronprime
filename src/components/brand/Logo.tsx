import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * AXERON PRIME logo — vector rendition of the brand mark: a geometric "A" crossed by a rising
 * gold swoosh, with ascending candlesticks beneath. `variant="dark"` is for dark backgrounds.
 */
export function LogoMark({ className, variant = "dark" }: { className?: string; variant?: "dark" | "light" }) {
  const id = useId().replace(/:/g, "");
  const metal = variant === "dark" ? ["#FFFFFF", "#C9D1DB", "#8D99A8"] : ["#24466D", "#142B45", "#101C2C"];
  return (
    <svg viewBox="0 0 64 52" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`m${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={metal[0]} />
          <stop offset=".55" stopColor={metal[1]} />
          <stop offset="1" stopColor={metal[2]} />
        </linearGradient>
        <linearGradient id={`g${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#A87C1E" />
          <stop offset=".5" stopColor="#F2CF6B" />
          <stop offset="1" stopColor="#D9A93A" />
        </linearGradient>
      </defs>
      {/* left leg + apex */}
      <path d="M27 2h10L18.5 40.5H8.5Z" fill={`url(#m${id})`} />
      {/* right leg */}
      <path d="M38.5 5 58 50H47.5L40.8 34.5c2.6-2.4 2.4-6.2-.1-8.6L35.6 14Z" fill={`url(#m${id})`} />
      {/* candlesticks */}
      <g fill={`url(#g${id})`}>
        <rect x="27.3" y="31" width="1" height="13" rx=".5" />
        <rect x="26" y="34" width="3.6" height="7" rx=".6" fill={metal[1]} />
        <rect x="32.3" y="26" width="1" height="13" rx=".5" />
        <rect x="31" y="28.5" width="3.6" height="7.5" rx=".6" />
        <rect x="37.3" y="21" width="1" height="12" rx=".5" />
        <rect x="36" y="23" width="3.6" height="7" rx=".6" />
      </g>
      {/* rising swoosh */}
      <path d="M6 47C15 32 30 22 56 18.5 33 24 20 33 11.5 48Z" fill={`url(#g${id})`} />
    </svg>
  );
}

export function Logo({ variant = "dark", className, compact }: { variant?: "dark" | "light"; className?: string; compact?: boolean }) {
  const onDark = variant === "dark";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-auto shrink-0" variant={variant} />
      {!compact && (
        <span className="flex flex-col leading-none" aria-hidden="true">
          <span className={cn("font-display text-[1.32rem] font-extrabold tracking-[0.06em]", onDark ? "text-white" : "text-navy")}>
            AXERON
          </span>
          <span className="mt-1 flex items-center gap-1.5">
            <span className="h-px w-3 bg-gold" />
            <span className={cn("text-[0.56rem] font-semibold tracking-[0.55em]", onDark ? "text-gold-light" : "text-gold-dark")}>PRIME</span>
            <span className="h-px w-3 bg-gold" />
          </span>
        </span>
      )}
      <span className="sr-only">AXERON PRIME</span>
    </span>
  );
}
