import { portal } from "@/content/portal";
/**
 * AXERON PRIME — central site configuration.
 *
 * Everything in this file is CMS-managed content. It is kept as typed local data so the
 * site builds without external services, and can be swapped for a headless CMS (e.g. Sanity)
 * by replacing the getters in `src/lib/cms.ts`.
 *
 * COMPLIANCE RULES (do not remove):
 *  - Never publish a statistic, licence, award or regulatory claim unless `verified: true`
 *    and it has been signed off by Compliance for the relevant legal entity.
 *  - Placeholder values are wrapped in [square brackets] and must be replaced before launch.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.axeronprime.com";

export const company = {
  brand: "AXERON PRIME",
  tagline: "Trade Beyond Limits.",
  altTagline: "Precision Meets Opportunity.",
  // Legal entity details — PLACEHOLDERS until incorporation/registration documents are final.
  legalName: "[Axeron Prime legal entity name]",
  registrationNumber: "[Company registration number]",
  registeredAddress: "[Registered office address]",
  jurisdiction: "[Jurisdiction of incorporation]",
  // Confirmed support mailbox. Compliance/legal enquiries also go here until a separate
  // compliance mailbox exists.
  supportEmail: "support@axeronprime.com",
  complianceEmail: "support@axeronprime.com",
  supportPhone: "[+00 0000 000 000]",
  supportHours: "24 hours a day, Monday to Friday (placeholder — confirm before launch)",
  foundedYear: null as number | null,
};

/**
 * Regulatory status. While `isRegulated` is false the site must NOT imply that the company
 * is licensed or authorised by any regulator.
 */
export const regulatory = {
  isRegulated: false,
  licences: [] as { regulator: string; licenceNumber: string; entity: string; url: string }[],
  statusNotice:
    "AXERON PRIME is in a pre-launch phase. Regulatory licences have not yet been granted and live trading services are not available. Details of any authorisation will be published here once approvals have been obtained.",
  /**
   * Percentage of retail investor accounts that lose money when trading CFDs with the
   * relevant entity. Only display when verified for that entity and updated as required.
   */
  retailLossPercentage: null as number | null,
  retailLossAsOf: null as string | null,
  restrictedJurisdictions: "[List of jurisdictions where services are not offered]",
};

export const riskWarning =
  "Trading leveraged products such as Forex and CFDs carries a high level of risk and may not be suitable for all investors. Leverage can work against you as well as for you, and you may lose more than your initial deposit where negative balance protection does not apply. You do not own the underlying asset. Before trading, consider your objectives, experience and financial situation, read our Risk Disclosure, and seek independent advice if necessary.";

export function retailLossStatement(): string | null {
  if (regulatory.retailLossPercentage == null) return null;
  return `${regulatory.retailLossPercentage}% of retail investor accounts lose money when trading CFDs with this provider${regulatory.retailLossAsOf ? ` (as of ${regulatory.retailLossAsOf})` : ""}. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.`;
}

/** Company statistics — only `verified: true` entries are ever rendered. */
export const companyStats: { label: string; value: number; prefix?: string; suffix?: string; verified: boolean }[] = [
  { label: "Years of experience", value: 0, suffix: "+", verified: false },
  { label: "Registered clients", value: 0, suffix: "+", verified: false },
  { label: "Trading instruments", value: 0, suffix: "+", verified: false },
  { label: "Countries served", value: 0, suffix: "+", verified: false },
  { label: "Customer satisfaction", value: 0, suffix: "%", verified: false },
];

export const certifications: { name: string; issuer: string; verified: boolean }[] = [
  // e.g. { name: "ISO/IEC 27001", issuer: "[Certification body]", verified: false }
];

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/" },
  { name: "X", href: "https://x.com/" },
  { name: "YouTube", href: "https://www.youtube.com/" },
  { name: "Instagram", href: "https://www.instagram.com/" },
];

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; columns: { title: string; links: NavLink[] }[]; feature?: { title: string; text: string; href: string; cta: string } };

export const mainNav: NavGroup[] = [
  {
    label: "Markets",
    href: "/markets",
    columns: [
      {
        title: "Asset classes",
        links: [
          { label: "Forex", href: "/forex", description: "Major, minor and exotic currency pairs" },
          { label: "Commodities", href: "/markets?category=commodities", description: "Gold, silver, oil and more" },
          { label: "Indices", href: "/markets?category=indices", description: "Major global stock indices" },
          { label: "Shares", href: "/markets?category=shares", description: "CFDs on leading global companies" },
          { label: "Cryptocurrencies", href: "/markets?category=crypto", description: "Supported crypto CFDs" },
        ],
      },
      {
        title: "Popular instruments",
        links: [
          { label: "EUR/USD", href: "/markets/eur-usd" },
          { label: "Gold (XAU/USD)", href: "/markets/xau-usd" },
          { label: "GBP/USD", href: "/markets/gbp-usd" },
          { label: "US Tech 100", href: "/markets/nas100" },
          { label: "Bitcoin (BTC/USD)", href: "/markets/btc-usd" },
        ],
      },
    ],
    feature: { title: "All markets", text: "Search instruments, compare spreads and check trading hours.", href: "/markets", cta: "View all markets" },
  },
  {
    label: "Trading",
    href: "/forex",
    columns: [
      {
        title: "Trading with us",
        links: [
          { label: "Forex trading", href: "/forex", description: "How currency trading works" },
          { label: "Trading costs", href: "/accounts#pricing", description: "Spreads, commissions and swaps" },
          { label: "Trading hours", href: "/forex#hours", description: "When the markets are open" },
          { label: "Deposits & withdrawals", href: "/accounts#funding", description: "Funding your account" },
        ],
      },
    ],
    feature: { title: "Understand the risks", text: "Leveraged trading carries significant risk. Learn how it works before you trade.", href: "/legal/risk-disclosure", cta: "Read risk disclosure" },
  },
  {
    label: "Platforms",
    href: "/platforms",
    columns: [
      {
        title: "Trading platforms",
        links: [
          { label: "MetaTrader 4", href: "/platforms/metatrader-4", description: "The classic FX platform" },
          { label: "MetaTrader 5", href: "/platforms/metatrader-5", description: "Multi-asset, more timeframes" },
          { label: "TradingView", href: "/platforms/tradingview", description: "Social charting, trade from charts" },
          { label: "cTrader", href: "/platforms/ctrader", description: "Depth-of-market & cBots" },
          { label: "Axeron WebTrader", href: "/platforms/axeron-webtrader", description: "Our browser-based platform" },
        ],
      },
    ],
    feature: { title: "Compare platforms", text: "See charting, automation and device support side by side.", href: "/platforms#compare", cta: "Compare now" },
  },
  {
    label: "Accounts",
    href: "/accounts",
    columns: [
      {
        title: "Account types",
        links: [
          { label: "Standard account", href: "/accounts#standard", description: "Spread-only pricing" },
          { label: "Pro (Raw) account", href: "/accounts#pro", description: "Raw spreads + commission" },
          { label: "Demo account", href: portal.signupUrl, description: "Practise with virtual funds" },
          { label: "Compare accounts", href: "/accounts#compare", description: "Side-by-side specifications" },
        ],
      },
    ],
    feature: { title: "Open an account", text: "Start with a free demo, or apply for a live account.", href: portal.signupUrl, cta: "Get started" },
  },
  {
    label: "Tools",
    href: "/tools",
    columns: [
      {
        title: "Calculators",
        links: [
          { label: "Pip calculator", href: "/tools/pip-calculator" },
          { label: "Position size calculator", href: "/tools/position-size-calculator" },
          { label: "Margin calculator", href: "/tools/margin-calculator" },
          { label: "Profit & loss calculator", href: "/tools/trading-calculator" },
          { label: "Currency converter", href: "/tools/currency-converter" },
        ],
      },
      {
        title: "Research",
        links: [
          { label: "Economic calendar", href: "/tools/economic-calendar" },
          { label: "Market analysis", href: "/tools/market-analysis" },
        ],
      },
    ],
  },
  {
    label: "Learn",
    href: "/education",
    columns: [
      {
        title: "Education centre",
        links: [
          { label: "Forex for beginners", href: "/education?category=beginners" },
          { label: "Technical analysis", href: "/education?category=technical-analysis" },
          { label: "Fundamental analysis", href: "/education?category=fundamental-analysis" },
          { label: "Risk management", href: "/education?category=risk-management" },
          { label: "Trading psychology", href: "/education?category=trading-psychology" },
        ],
      },
    ],
    feature: { title: "Beginner's pathway", text: "Six structured steps from 'what is Forex?' to your first demo trade.", href: "/education#pathway", cta: "Start learning" },
  },
  {
    label: "About Us",
    href: "/about",
    columns: [
      {
        title: "Company",
        links: [
          { label: "About AXERON PRIME", href: "/about" },
          { label: "Regulatory information", href: "/legal/regulatory" },
          { label: "Security", href: "/about#security" },
          { label: "Careers", href: "/about#careers" },
          { label: "Contact us", href: "/contact" },
        ],
      },
    ],
  },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Careers", href: "/about#careers" },
      { label: "Newsroom", href: "/about#newsroom" },
    ],
  },
  {
    title: "Trading",
    links: [
      { label: "Forex", href: "/forex" },
      { label: "Commodities", href: "/markets?category=commodities" },
      { label: "Indices", href: "/markets?category=indices" },
      { label: "Shares", href: "/markets?category=shares" },
      { label: "Cryptocurrencies", href: "/markets?category=crypto" },
    ],
  },
  {
    title: "Platforms",
    links: [
      { label: "MT4", href: "/platforms/metatrader-4" },
      { label: "MT5", href: "/platforms/metatrader-5" },
      { label: "TradingView", href: "/platforms/tradingview" },
      { label: "cTrader", href: "/platforms/ctrader" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Education", href: "/education" },
      { label: "Market Analysis", href: "/tools/market-analysis" },
      { label: "Economic Calendar", href: "/tools/economic-calendar" },
      { label: "Trading Calculators", href: "/tools" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/legal/terms" },
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Risk Disclosure", href: "/legal/risk-disclosure" },
      { label: "Cookie Policy", href: "/legal/cookie-policy" },
      { label: "Regulatory Information", href: "/legal/regulatory" },
    ],
  },
];
