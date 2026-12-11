import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main" className="hero-bg grid min-h-screen place-items-center px-6 text-center text-white">
      <div>
        <Link href="/" aria-label="AXERON PRIME home" className="inline-block"><Logo variant="dark" /></Link>
        <p className="num mt-12 font-display text-7xl font-extrabold text-emerald">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold">This page has moved off the chart.</h1>
        <p className="mt-3 text-white/65">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonClass("primary", "lg")}>Back to home</Link>
          <Link href="/markets" className={buttonClass("outline-light", "lg")}>Explore markets</Link>
        </div>
      </div>
    </main>
  );
}
