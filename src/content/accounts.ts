import { portal } from "@/content/portal";
/**
 * Account types — CMS-managed. All specifications below are ILLUSTRATIVE and must be replaced
 * with the company's approved product schedule before launch. `specsApproved` controls the
 * "Illustrative" label shown in the UI.
 */
export const specsApproved = false;

export type AccountType = {
  id: "standard" | "pro" | "demo";
  number: string;
  name: string;
  tagline: string;
  features: string[];
  cta: { label: string; href: string };
  highlight?: boolean;
  specs: Record<string, string>;
};

export const comparisonRows = [
  "Minimum deposit",
  "Spreads",
  "Commission",
  "Leverage",
  "Available platforms",
  "Account currency",
  "Execution model",
] as const;

export const accountTypes: AccountType[] = [
  {
    id: "standard",
    number: "01",
    name: "Standard",
    tagline: "Straightforward, all-in pricing",
    features: [
      "Competitive spreads",
      "No separate FX commission, where applicable",
      "Access to supported trading platforms",
      "Suitable for traders seeking straightforward pricing",
    ],
    cta: { label: "Open Standard Account", href: portal.signupUrl },
    specs: {
      "Minimum deposit": "USD 200",
      Spreads: "From 1.0 pips",
      Commission: "None on FX",
      Leverage: "Up to 1:30 (retail)",
      "Available platforms": "MT4, MT5, TradingView, cTrader, WebTrader",
      "Account currency": "USD, EUR, GBP, AUD",
      "Execution model": "Market execution",
    },
  },
  {
    id: "pro",
    number: "02",
    name: "Raw / Pro",
    tagline: "Raw spreads plus a fixed commission",
    highlight: true,
    features: [
      "Raw spreads, where available",
      "Commission-based pricing",
      "Advanced trading conditions",
      "Designed for experienced traders",
    ],
    cta: { label: "Explore Pro Account", href: "/accounts#pro" },
    specs: {
      "Minimum deposit": "USD 1,000",
      Spreads: "From 0.0 pips",
      Commission: "USD 3.50 per lot, per side",
      Leverage: "Up to 1:30 (retail)",
      "Available platforms": "MT4, MT5, TradingView, cTrader, WebTrader",
      "Account currency": "USD, EUR, GBP, AUD",
      "Execution model": "Market execution",
    },
  },
  {
    id: "demo",
    number: "03",
    name: "Demo",
    tagline: "Practise with virtual funds",
    features: [
      "Virtual trading funds",
      "Practise without risking real capital",
      "Explore trading platforms",
      "Test trading strategies",
    ],
    cta: { label: "Open Demo Account", href: portal.signupUrl },
    specs: {
      "Minimum deposit": "None — virtual funds",
      Spreads: "Mirrors selected account type",
      Commission: "Mirrors selected account type",
      Leverage: "Mirrors selected account type",
      "Available platforms": "MT4, MT5, TradingView, cTrader, WebTrader",
      "Account currency": "USD, EUR, GBP, AUD",
      "Execution model": "Simulated — no real orders",
    },
  },
];

export const fundingMethods = [
  { method: "Bank wire transfer", deposit: "1–3 business days", withdrawal: "1–5 business days", fee: "No AXERON PRIME fee; your bank may charge" },
  { method: "Debit / credit card", deposit: "Typically instant", withdrawal: "3–5 business days", fee: "No AXERON PRIME fee" },
  { method: "E-wallets (where available)", deposit: "Typically instant", withdrawal: "1 business day", fee: "Provider fees may apply" },
];
