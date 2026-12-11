import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline-light" | "dark" | "link";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-emerald text-white hover:bg-emerald-600 shadow-[0_8px_20px_-8px_rgba(0,184,138,.6)] hover:-translate-y-0.5",
  secondary: "bg-white text-navy ring-1 ring-line hover:ring-navy/30 hover:-translate-y-0.5",
  dark: "bg-navy text-white hover:bg-navy-700 hover:-translate-y-0.5",
  ghost: "text-navy hover:bg-surface",
  "outline-light": "text-white ring-1 ring-white/30 hover:bg-white/10 hover:ring-white/60",
  link: "text-emerald-700 hover:text-emerald-600 px-0 py-0 underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-2.5 text-[0.95rem]",
  lg: "px-6 py-3.5 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], variant !== "link" && sizes[size], className);
}

export function ButtonLink({ href, variant, size, className, children, ...rest }: { href: string; variant?: Variant; size?: Size; className?: string; children: ReactNode } & Omit<ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, className, ...rest }: { variant?: Variant; size?: Size } & ComponentProps<"button">) {
  return <button className={buttonClass(variant, size, className)} {...rest} />;
}
