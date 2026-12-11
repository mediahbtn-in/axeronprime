import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { HeroDashboard } from "@/components/home/HeroDashboard";
import { riskWarning } from "@/content/site";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <aside className="hero-bg relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col">
        <div className="grid-overlay absolute inset-0" aria-hidden />
        <Link href="/" className="relative" aria-label="AXERON PRIME home"><Logo /></Link>
        <div className="relative my-auto py-10">
          <p className="font-display text-4xl font-extrabold leading-tight">Precision Meets<br /><span className="text-emerald">Opportunity.</span></p>
          <p className="mt-4 max-w-md text-white/65">Your gateway to global financial markets — with transparent pricing, powerful platforms and clear risk information.</p>
          <div className="mt-10 scale-[.85] origin-left"><HeroDashboard /></div>
        </div>
        <p className="relative flex gap-2 text-xs leading-relaxed text-white/45"><ShieldCheck className="h-4 w-4 shrink-0" aria-hidden />{riskWarning}</p>
      </aside>
      <main id="main" className="flex flex-col px-5 py-8 sm:px-10">
        <div className="-mx-5 -mt-8 flex items-center justify-between bg-midnight px-5 py-4 sm:-mx-10 sm:px-10 lg:hidden">
          <Link href="/" aria-label="AXERON PRIME home"><Logo /></Link>
          <Link href="/" className="py-2 text-sm font-semibold text-white/70 hover:text-white">← Website</Link>
        </div>
        <div className="hidden justify-end lg:flex">
          <Link href="/" className="text-sm font-semibold text-muted hover:text-ink">← Back to website</Link>
        </div>
        <div className="mx-auto my-auto w-full max-w-md py-10">{children}</div>
        <p className="text-center text-xs text-muted lg:hidden">{riskWarning}</p>
      </main>
    </div>
  );
}
