import Link from "next/link";
import { AlertTriangle, Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { company, footerNav, regulatory, retailLossStatement, riskWarning, socials } from "@/content/site";
import { CookieSettingsLink } from "./CookieConsent";

const socialIcon: Record<string, React.ReactNode> = {
  LinkedIn: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.84-2.05 3.79-2.05C21.6 8.65 22 11.2 22 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21h-4V9Z" />,
  X: <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.32l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.72H5.58L16.67 19.2Z" />,
  YouTube: <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />,
  Instagram: <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2c-2.7 0-3.1 0-4.1.06C4.6 2.2 2.2 4.6 2.06 7.9 2 8.9 2 9.3 2 12s0 3.1.06 4.1c.15 3.3 2.55 5.7 5.84 5.84C8.9 22 9.3 22 12 22s3.1 0 4.1-.06c3.3-.15 5.7-2.55 5.84-5.84.06-1 .06-1.4.06-4.1s0-3.1-.06-4.1C21.8 4.6 19.4 2.2 16.1 2.06 15.1 2 14.7 2 12 2Z" />,
};

export function Footer() {
  const loss = retailLossStatement();
  return (
    <footer className="bg-midnight text-white">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              {company.tagline} Navigate global markets with precision technology and transparent trading conditions.
            </p>
            <a href={`mailto:${company.supportEmail}`} className="mt-5 inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-white/85 transition-colors hover:text-emerald">
              <Mail className="h-4 w-4 text-emerald" aria-hidden /> {company.supportEmail}
            </a>
            <ul className="mt-4 flex gap-2" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`AXERON PRIME on ${s.name}`} className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-white/70 ring-1 ring-white/10 transition hover:bg-emerald hover:text-white hover:ring-emerald">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" fillRule="evenodd" aria-hidden>{socialIcon[s.name]}</svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {footerNav.map((col) => (
              <div key={col.title}>
                <h2 className="mb-4 text-sm font-bold text-white">{col.title}</h2>
                <ul className="grid gap-0.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="inline-block py-1.5 text-sm text-white/60 transition-colors hover:text-emerald">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-gold/30 bg-white/[0.03] p-6 md:p-8" role="note" aria-label="Risk warning">
          <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-gold-light">
            <AlertTriangle className="h-4 w-4" aria-hidden /> Risk warning
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{riskWarning}</p>
          {loss && <p className="mt-3 text-sm font-semibold text-white">{loss}</p>}
        </div>

        <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/45">
          <p>
            <strong className="text-white/70">Company information:</strong> {company.brand} is a trading name of {company.legalName}, registered in {company.jurisdiction} under company number {company.registrationNumber}. Registered office: {company.registeredAddress}.
          </p>
          <p>
            <strong className="text-white/70">Regulatory status:</strong> {regulatory.isRegulated ? regulatory.licences.map((l) => `${l.entity} is authorised and regulated by ${l.regulator} (licence ${l.licenceNumber}).`).join(" ") : regulatory.statusNotice}{" "}
            <Link href="/legal/regulatory" className="underline hover:text-white">Regulatory information</Link>.
          </p>
          <p>
            The information on this website is general in nature and does not take into account your objectives, financial situation or needs. It does not constitute investment advice. Services are not available to residents of jurisdictions where their distribution would be contrary to local law or regulation, including {regulatory.restrictedJurisdictions}.
          </p>
          <div className="flex flex-col justify-between gap-3 pt-2 sm:flex-row">
            <p>© {new Date().getFullYear()} {company.brand}. All rights reserved. MetaTrader, TradingView and cTrader are trademarks of their respective owners.</p>
            <CookieSettingsLink />
          </div>
        </div>
      </div>
    </footer>
  );
}
