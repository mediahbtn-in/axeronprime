"use client";

import { portal } from "@/content/portal";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { buttonClass } from "@/components/ui/Button";
import { mainNav } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow];
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev[0];
      document.body.style.overflow = prev[1];
    };
  }, [mobileOpen]);

  const solid = scrolled || openMenu !== null || mobileOpen;

  const enter = (i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(i);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid ? "bg-midnight/95 shadow-[0_1px_0_rgba(255,255,255,.06),0_10px_30px_-20px_rgba(0,0,0,.6)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="container flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="AXERON PRIME — home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block" onMouseLeave={leave}>
          <ul className="flex items-center gap-1">
            {mainNav.map((g, i) => (
              <li key={g.label} onMouseEnter={() => enter(i)}>
                <button
                  type="button"
                  aria-expanded={openMenu === i}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(openMenu === i ? null : i)}
                  onFocus={() => enter(i)}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-3 py-2 text-[0.92rem] font-semibold transition-colors",
                    "text-white/85 hover:text-white",
                    openMenu === i && "text-emerald",
                  )}
                >
                  {g.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", openMenu === i && "rotate-180")} aria-hidden />
                </button>
              </li>
            ))}
          </ul>

          {openMenu !== null && (
            <div
              className="absolute inset-x-0 top-full animate-menu border-t border-line bg-white shadow-lift"
              onMouseEnter={() => enter(openMenu)}
              onMouseLeave={leave}
            >
              <MegaPanel index={openMenu} onNavigate={() => setOpenMenu(null)} />
            </div>
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href={portal.loginUrl} className={cn(buttonClass("ghost", "sm"), "text-white hover:bg-white/10")}>
            Login
          </Link>
          <Link href={portal.signupUrl} className={buttonClass("primary", "sm")}>
            Open an Account
          </Link>
        </div>

        <button
          type="button"
          className={cn("grid h-10 w-10 place-items-center rounded-md lg:hidden", "text-white")}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

    </header>
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[72px] z-[70] overflow-y-auto overscroll-contain bg-midnight text-white animate-menu lg:hidden">
          <nav id="mobile-menu" aria-label="Mobile" className="container py-4">
            <ul className="divide-y divide-white/10">
              {mainNav.map((g, i) => (
                <li key={g.label}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 font-display text-lg font-bold text-white"
                    aria-expanded={mobileSection === i}
                    onClick={() => setMobileSection(mobileSection === i ? null : i)}
                  >
                    {g.label}
                    <ChevronDown className={cn("h-5 w-5 text-white/60 transition-transform", mobileSection === i && "rotate-180 text-emerald")} aria-hidden />
                  </button>
                  {mobileSection === i && (
                    <ul className="pb-4">
                      {g.columns.flatMap((c) => c.links).map((l) => (
                        <li key={l.href + l.label}>
                          <Link href={l.href} className="block rounded-md px-3 py-3 text-white/75 hover:bg-white/5 hover:text-white" onClick={() => setMobileOpen(false)}>
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
              <Link href={portal.signupUrl} className={buttonClass("primary", "lg")} onClick={() => setMobileOpen(false)}>
                Open an Account
              </Link>
              <Link href={portal.loginUrl} className={buttonClass("outline-light", "lg")} onClick={() => setMobileOpen(false)}>
                Login
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

function MegaPanel({ index, onNavigate }: { index: number; onNavigate: () => void }) {
  const g = mainNav[index];
  return (
    <div className="container grid gap-10 py-10" style={{ gridTemplateColumns: g.feature ? `repeat(${g.columns.length}, minmax(0,1fr)) 320px` : `repeat(${Math.max(g.columns.length, 2)}, minmax(0,1fr))` }}>
      {g.columns.map((col) => (
        <div key={col.title}>
          <p className="eyebrow mb-4 text-muted">{col.title}</p>
          <ul className="grid gap-1">
            {col.links.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} onClick={onNavigate} className="group -mx-3 block rounded-lg px-3 py-2.5 transition-colors hover:bg-surface">
                  <span className="flex items-center gap-2 font-semibold text-ink group-hover:text-emerald-700">
                    {l.label}
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                  </span>
                  {l.description && <span className="mt-0.5 block text-sm text-muted">{l.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {g.feature && (
        <Link href={g.feature.href} onClick={onNavigate} className="hero-bg group relative overflow-hidden rounded-2xl p-6 text-white">
          <div className="grid-overlay absolute inset-0" aria-hidden />
          <div className="relative">
            <p className="font-display text-xl font-bold">{g.feature.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{g.feature.text}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald">
              {g.feature.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      )}
    </div>
  );
}
