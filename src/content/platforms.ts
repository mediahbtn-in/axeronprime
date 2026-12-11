/**
 * Trading platforms. Platform availability is subject to final vendor licensing agreements.
 * MetaTrader, TradingView and cTrader are trademarks of their respective owners.
 */
export type Platform = {
  slug: string;
  name: string;
  short: string;
  vendor: string;
  description: string;
  longDescription: string;
  features: string[];
  devices: ("Desktop" | "Web" | "iOS" | "Android" | "macOS")[];
  bestFor: string;
  compare: Record<string, boolean | string>;
};

export const compareFeatures = [
  "Desktop application",
  "Web platform",
  "Mobile apps",
  "Advanced charting",
  "Built-in indicators",
  "Automated trading",
  "Depth of market",
  "Drawing & technical analysis tools",
  "Timeframes",
] as const;

export const platforms: Platform[] = [
  {
    slug: "metatrader-4",
    name: "MetaTrader 4",
    short: "MT4",
    vendor: "MetaQuotes",
    description: "The industry-standard platform for Forex trading, with Expert Advisors and a vast indicator ecosystem.",
    longDescription:
      "MetaTrader 4 remains one of the most widely used retail Forex platforms. Its stable, lightweight design, extensive library of custom indicators and support for Expert Advisors (EAs) make it a dependable choice for discretionary and automated FX traders alike.",
    features: ["Expert Advisors (MQL4)", "30 built-in indicators", "9 timeframes", "One-click trading"],
    devices: ["Desktop", "Web", "iOS", "Android"],
    bestFor: "FX traders who value simplicity and a large EA community",
    compare: { "Desktop application": true, "Web platform": true, "Mobile apps": true, "Advanced charting": true, "Built-in indicators": "30", "Automated trading": "Expert Advisors (MQL4)", "Depth of market": false, "Drawing & technical analysis tools": true, Timeframes: "9" },
  },
  {
    slug: "metatrader-5",
    name: "MetaTrader 5",
    short: "MT5",
    vendor: "MetaQuotes",
    description: "A multi-asset successor to MT4 with more timeframes, indicators, an economic calendar and depth of market.",
    longDescription:
      "MetaTrader 5 extends the MT4 experience with additional order types, 21 timeframes, 38 built-in indicators, an integrated economic calendar and a faster, multi-threaded strategy tester for algorithmic traders.",
    features: ["Expert Advisors (MQL5)", "38 built-in indicators", "21 timeframes", "Depth of market", "Multi-threaded strategy tester"],
    devices: ["Desktop", "Web", "iOS", "Android", "macOS"],
    bestFor: "Multi-asset traders and algorithmic strategy developers",
    compare: { "Desktop application": true, "Web platform": true, "Mobile apps": true, "Advanced charting": true, "Built-in indicators": "38", "Automated trading": "Expert Advisors (MQL5)", "Depth of market": true, "Drawing & technical analysis tools": true, Timeframes: "21" },
  },
  {
    slug: "tradingview",
    name: "TradingView",
    short: "TradingView",
    vendor: "TradingView",
    description: "Trade directly from world-class charts with a huge library of indicators and a global community of traders.",
    longDescription:
      "Connect your AXERON PRIME account to TradingView and place orders directly from its intuitive, browser-based charts. Access hundreds of built-in indicators, Pine Script™ custom studies and ideas shared by a global trading community.",
    features: ["Trade from charts", "100+ built-in indicators", "Pine Script™ studies", "Price alerts", "Social ideas & community"],
    devices: ["Web", "Desktop", "iOS", "Android"],
    bestFor: "Chart-focused traders who want a modern, social experience",
    compare: { "Desktop application": true, "Web platform": true, "Mobile apps": true, "Advanced charting": true, "Built-in indicators": "100+", "Automated trading": "Alerts & Pine Script™ (strategy testing)", "Depth of market": true, "Drawing & technical analysis tools": true, Timeframes: "Custom" },
  },
  {
    slug: "ctrader",
    name: "cTrader",
    short: "cTrader",
    vendor: "Spotware",
    description: "A sleek platform built for transparency, with level II pricing, advanced order types and C# algorithmic trading.",
    longDescription:
      "cTrader offers a clean, intuitive interface with full depth-of-market, detachable charts and advanced risk-management order types. Algorithmic traders can build and backtest cBots in C# using cTrader Algo.",
    features: ["cBots in C# (cTrader Algo)", "Level II depth of market", "Detachable charts", "Advanced order protection"],
    devices: ["Desktop", "Web", "iOS", "Android", "macOS"],
    bestFor: "Traders who want depth-of-market transparency and C# automation",
    compare: { "Desktop application": true, "Web platform": true, "Mobile apps": true, "Advanced charting": true, "Built-in indicators": "70+", "Automated trading": "cBots (C#)", "Depth of market": true, "Drawing & technical analysis tools": true, Timeframes: "26" },
  },
  {
    slug: "axeron-webtrader",
    name: "Axeron WebTrader",
    short: "WebTrader",
    vendor: "AXERON PRIME",
    description: "Our proprietary browser-based platform — clean, fast and designed around clear risk information.",
    longDescription:
      "Axeron WebTrader is AXERON PRIME's own browser-based trading platform, designed to put pricing, margin and risk information front and centre. It requires no download and works across modern desktop and mobile browsers. Feature availability will be confirmed at launch.",
    features: ["No download required", "Clear margin & risk display", "Integrated client portal", "Responsive design"],
    devices: ["Web", "iOS", "Android"],
    bestFor: "Traders who want a simple, browser-based experience",
    compare: { "Desktop application": false, "Web platform": true, "Mobile apps": "Mobile web", "Advanced charting": true, "Built-in indicators": "To be confirmed", "Automated trading": false, "Depth of market": false, "Drawing & technical analysis tools": true, Timeframes: "To be confirmed" },
  },
];

export function getPlatform(slug: string) {
  return platforms.find((p) => p.slug === slug);
}
