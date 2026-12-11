import Image from "next/image";
import { cn } from "@/lib/utils";
import horizontal from "../../../public/brand/axeron-prime-logo-horizontal.png";
import mark from "../../../public/brand/axeron-prime-mark.png";

/**
 * AXERON PRIME logo, rendered from the official artwork (transparent PNGs extracted from the
 * supplied files in /public/brand). The silver lettering is designed for dark backgrounds, so
 * always place it on Midnight/Deep Blue surfaces.
 */
export function LogoMark({ className }: { className?: string }) {
  return <Image src={mark} alt="" aria-hidden="true" className={cn("h-10 w-auto", className)} sizes="120px" priority />;
}

export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src={compact ? mark : horizontal}
        alt="AXERON PRIME"
        className={cn("w-auto", compact ? "h-10" : "h-10 sm:h-12")}
        sizes={compact ? "120px" : "360px"}
        priority
      />
    </span>
  );
}
