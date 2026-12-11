import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Panel({ title, action, children, className }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("min-w-0 rounded-2xl bg-white ring-1 ring-line shadow-card", className)}>
      {title && (
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-4 py-4 sm:px-6">
          <h2 className="font-display font-bold text-ink">{title}</h2>
          {action}
        </header>
      )}
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}

export function DemoTag() {
  return <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-800">Demo · virtual</span>;
}

export function LiveTag() {
  return <span className="rounded-md bg-navy px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">Live</span>;
}

export function EmptyState({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed border-line px-6 py-10 text-center">
      <span className="text-muted">{icon}</span>
      <p className="mt-3 font-semibold text-ink">{title}</p>
      {children && <div className="mt-1 max-w-md text-sm text-muted">{children}</div>}
    </div>
  );
}

export function PageTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-8">
      <h1 className="font-display text-2xl font-extrabold text-ink md:text-3xl">{title}</h1>
      {intro && <p className="mt-1 text-muted">{intro}</p>}
    </div>
  );
}
