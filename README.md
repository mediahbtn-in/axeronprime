# AXERON PRIME — Website & Client Portal

Website and client portal for **AXERON PRIME**, a Forex and CFD brokerage. *Trade Beyond Limits.*

Built with **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS**. It also uses TradingView Lightweight Charts™, Recharts, Zod and Supabase Auth (optional).

## Quick start

```bash
npm install
cp .env.example .env.local   # optional: add keys (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

The site runs with **no external services configured**. In that case:

- **Market data** falls back to sample data. It is labelled "Sample data" everywhere and is never presented as live.
- **Authentication** runs in a labelled **preview mode**. No accounts are stored and no emails are sent. A "simulate verification" step stands in for the email link. In production, preview mode needs `AUTH_SECRET` (32+ characters); without it, login and registration are disabled.
- **Contact form** messages are validated, rate-limited and logged, but not emailed.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO, the sitemap and Open Graph |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Turns on real authentication: sign-up, email verification, login, password recovery |
| `AUTH_SECRET` | Signs preview-mode sessions (needed for preview mode in production) |
| `MARKET_DATA_API_KEY` | Twelve Data API key for indicative, delayed prices |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Email notifications for contact and support forms |

For Supabase, add `<site>/auth/callback` to the allowed redirect URLs.

## Client portal (CRM)

Client login, registration, verification, funding and account management are handled by the
AXERON PRIME client portal at `portal.axeronprime.com`, run by the CRM provider.

- Every "Login", "Open an Account", "Open Live/Demo Account" and "Trade" button links directly to
  the portal (`src/content/portal.ts`).
- The website's own `/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`
  and `/dashboard/*` pages redirect to the portal (`next.config.ts`), so old links and bookmarks
  keep working.
- To change the URLs, set `NEXT_PUBLIC_PORTAL_LOGIN_URL` and `NEXT_PUBLIC_PORTAL_SIGNUP_URL` in
  Vercel and redeploy.
- The built-in preview login and dashboard code is still in the repository but no longer reachable.
  It can be re-enabled by removing those redirects and links.
- Never link the portal's admin back-office from the public website.

## Pages

| Area | Routes |
| --- | --- |
| Marketing | `/`, `/forex`, `/markets`, `/markets/[instrument]` (32 SEO landing pages), `/platforms`, `/platforms/[platform]`, `/accounts`, `/about`, `/contact` |
| Tools | `/tools` plus pip, position size, margin, profit & loss, currency converter, economic calendar and market analysis pages |
| Education | `/education` (search, categories, courses, pathway, videos) and `/education/[slug]` articles |
| Legal | `/legal` plus risk disclosure, terms, privacy, cookie policy and regulatory information |
| Auth | `/login`, `/register` (live and demo flows kept separate), `/verify-email`, `/forgot-password`, `/reset-password`, `/auth/callback` |
| Client portal | `/dashboard` (overview, accounts, platforms, deposits, withdrawals, transactions, verification, profile, support). Protected by middleware |
| SEO | `/sitemap.xml`, `/robots.txt`, generated Open Graph image, JSON-LD (Organization, FAQPage, Article, BreadcrumbList) |

## Content management

All business content is typed data in `src/content/`, so it can be edited without touching the UI:

| File | Contents |
| --- | --- |
| `site.ts` | Company details, regulatory status, risk warning, verified statistics, navigation |
| `accounts.ts` | Account types and specifications (`specsApproved` controls the "illustrative" label) |
| `markets.ts` | Instrument catalogue, specifications, sample prices |
| `platforms.ts`, `education.ts`, `faq.ts`, `calendar.ts`, `legal.ts`, `tools.ts` | Content for the matching sections |

To move to a headless CMS such as Sanity, replace these modules with fetchers that return the same types.

## Compliance safeguards built in

- **Statistics, certifications and licences:** shown only where `verified: true`. Today none are, so none are shown.
- **Regulatory status:** `regulatory.isRegulated` is `false`, and the site states plainly that it is pre-launch and unlicensed.
- **Retail loss percentage:** shown only when `regulatory.retailLossPercentage` is set.
- **Placeholders:** values in `[square brackets]` must be replaced before launch.
- **Legal pages:** these are drafts and say so. They need review by qualified counsel.
- **Live accounts:** balances are never simulated. Demo balances are always labelled as virtual.
- **Identity documents:** never collected on-site. KYC is left to a dedicated verification provider, which is not yet integrated.
- **Trading signals:** not offered (`signalsSupported = false`).

## Security

- Security headers: HSTS, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy.
- Zod validation on both client and server.
- Same-origin checks and per-IP rate limiting on auth and contact endpoints. The rate limiter is in memory; use Redis or Upstash for multi-instance deployments.
- Honeypot spam protection.
- HTTP-only, signed, time-limited session cookies.
- Generic error messages, so the endpoints can't be used to find out which emails have accounts.
- Role-based helper `requireUser(roles)`.

## Before launch

1. Replace the placeholders in `src/content/site.ts` with the details of the operating entity and jurisdiction.
2. Confirm account specifications and set `specsApproved = true`.
3. Connect Supabase, a market data provider, an email provider and a KYC provider.
4. Connect the trading back-office or platform bridge so live account data reaches the dashboard.
5. Have the legal documents finalised by counsel.
6. Add analytics that respect the stored cookie consent (`ap_consent` cookie, `ap:consent-updated` event).
