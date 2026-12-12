import { portal } from "@/content/portal";
/**
 * Education centre content (CMS-managed). Educational material only — not investment advice.
 * Publication dates are the content's editorial dates and should be maintained in the CMS.
 */

export type EduCategory =
  | "beginners"
  | "technical-analysis"
  | "fundamental-analysis"
  | "trading-psychology"
  | "risk-management"
  | "advanced-strategies";

export const eduCategories: { id: EduCategory; label: string; description: string }[] = [
  { id: "beginners", label: "Forex for Beginners", description: "The building blocks of currency trading." },
  { id: "technical-analysis", label: "Technical Analysis", description: "Reading charts, trends and indicators." },
  { id: "fundamental-analysis", label: "Fundamental Analysis", description: "How economics and policy move markets." },
  { id: "trading-psychology", label: "Trading Psychology", description: "Discipline, bias and decision-making." },
  { id: "risk-management", label: "Risk Management", description: "Protecting capital and sizing positions." },
  { id: "advanced-strategies", label: "Advanced Trading Strategies", description: "Frameworks for experienced traders." },
];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: EduCategory;
  level: "Beginner" | "Intermediate" | "Advanced";
  format: "Article" | "Tutorial" | "Course lesson" | "Market insight";
  minutes: number;
  date: string; // ISO
  hue: number; // used for the generated cover illustration
  sections: { heading: string; body: string[]; list?: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "what-is-forex-trading",
    title: "What Is Forex Trading? A Clear Introduction",
    excerpt: "Understand what the foreign exchange market is, who trades it and why currency prices move.",
    category: "beginners",
    level: "Beginner",
    format: "Course lesson",
    minutes: 6,
    date: "2026-10-02",
    hue: 160,
    sections: [
      { heading: "The foreign exchange market", body: ["The foreign exchange (Forex or FX) market is where currencies are exchanged. It is a decentralised, over-the-counter market made up of banks, institutions, corporations, funds and individual traders, and is the largest financial market in the world by turnover.", "Unlike a stock exchange, there is no single central venue. Trading takes place electronically between participants around the world, which is why the market is open 24 hours a day, five days a week."] },
      { heading: "Why currencies move", body: ["Exchange rates move as supply and demand for each currency changes. Key drivers include interest rates set by central banks, inflation, economic growth, trade flows, political events and overall market sentiment."] },
      { heading: "How retail traders access Forex", body: ["Most retail traders speculate on exchange-rate movements using leveraged products such as contracts for difference (CFDs) or rolling spot FX. You do not take delivery of the currency itself — you trade on the price change.", "Because these products are leveraged, both gains and losses are magnified. It is essential to understand leverage, margin and risk management before trading with real money."], list: ["Practise first on a demo account", "Learn how pips, spreads and lot sizes work", "Only trade with money you can afford to lose"] },
    ],
  },
  {
    slug: "understanding-currency-pairs",
    title: "Understanding Currency Pairs: Base, Quote and Groups",
    excerpt: "How currency pairs are quoted, what base and quote currencies mean, and the difference between majors, minors and exotics.",
    category: "beginners",
    level: "Beginner",
    format: "Course lesson",
    minutes: 5,
    date: "2026-10-06",
    hue: 200,
    sections: [
      { heading: "Base and quote currency", body: ["Currencies are always traded in pairs, such as EUR/USD. The first currency is the base currency and the second is the quote currency. The price tells you how much of the quote currency is needed to buy one unit of the base currency.", "If EUR/USD is quoted at 1.0850, one euro costs 1.0850 US dollars. Buying the pair means you expect the euro to strengthen against the dollar; selling means you expect it to weaken."] },
      { heading: "Majors, minors and exotics", body: ["Major pairs all include the US dollar and are typically the most liquid, with the tightest spreads. Minor (cross) pairs combine two major currencies other than the US dollar, such as EUR/GBP. Exotic pairs combine a major currency with an emerging-market currency, such as USD/ZAR, and usually have wider spreads and higher volatility."] },
    ],
  },
  {
    slug: "pips-spreads-and-lot-sizes",
    title: "Pips, Spreads and Lot Sizes Explained",
    excerpt: "The units every Forex trader needs to understand to measure price moves and trading costs.",
    category: "beginners",
    level: "Beginner",
    format: "Tutorial",
    minutes: 7,
    date: "2026-10-09",
    hue: 140,
    sections: [
      { heading: "What is a pip?", body: ["A pip is the standard unit used to measure a change in an exchange rate. For most pairs it is the fourth decimal place (0.0001). For pairs quoted in Japanese yen it is the second decimal place (0.01)."] },
      { heading: "What is the spread?", body: ["Every quote has two prices: the bid (the price at which you can sell) and the ask (the price at which you can buy). The difference between them is the spread and is one of the main costs of trading. Spreads can widen during low liquidity or major news."] },
      { heading: "Lot sizes", body: ["Forex position sizes are commonly expressed in lots. A standard lot is 100,000 units of the base currency, a mini lot is 10,000 and a micro lot is 1,000. For EUR/USD, a one-pip move on a standard lot is worth about USD 10."], list: ["Standard lot: 100,000 units", "Mini lot: 10,000 units", "Micro lot: 1,000 units"] },
      { heading: "Try it yourself", body: ["Use our Pip Calculator to see how pip value changes with pair, lot size and account currency."] },
    ],
  },
  {
    slug: "introduction-to-technical-analysis",
    title: "An Introduction to Technical Analysis",
    excerpt: "Trends, support and resistance, and how traders use price charts to frame decisions.",
    category: "technical-analysis",
    level: "Beginner",
    format: "Course lesson",
    minutes: 8,
    date: "2026-10-14",
    hue: 210,
    sections: [
      { heading: "What technical analysis is", body: ["Technical analysis studies historical price and volume data to identify patterns and probabilities. It does not predict the future with certainty; it helps traders structure decisions and manage risk."] },
      { heading: "Trends", body: ["A trend is the general direction of the market. An uptrend forms higher highs and higher lows; a downtrend forms lower highs and lower lows. Many traders aim to trade in the direction of the prevailing trend."] },
      { heading: "Support and resistance", body: ["Support is a price area where buying interest has historically emerged; resistance is where selling interest has appeared. These zones are often used to plan entries, exits and stop-loss placement."] },
    ],
  },
  {
    slug: "reading-candlestick-charts",
    title: "How to Read Candlestick Charts",
    excerpt: "Open, high, low and close — and what common candlestick patterns may suggest about market sentiment.",
    category: "technical-analysis",
    level: "Beginner",
    format: "Tutorial",
    minutes: 6,
    date: "2026-10-20",
    hue: 175,
    sections: [
      { heading: "Anatomy of a candle", body: ["Each candlestick shows four prices for a period: open, high, low and close. The body spans open to close; the wicks show the high and low. A rising candle (close above open) is commonly shown in green, a falling one in red."] },
      { heading: "Common patterns", body: ["Patterns such as dojis, hammers and engulfing candles can indicate indecision or a potential shift in momentum. They are most useful when combined with context such as trend and key levels — never in isolation."] },
    ],
  },
  {
    slug: "moving-averages-and-rsi",
    title: "Moving Averages and RSI: Two Core Indicators",
    excerpt: "How two of the most popular indicators are calculated and how traders apply them.",
    category: "technical-analysis",
    level: "Intermediate",
    format: "Tutorial",
    minutes: 9,
    date: "2026-10-27",
    hue: 225,
    sections: [
      { heading: "Moving averages", body: ["A moving average smooths price data to show the underlying trend. A simple moving average (SMA) weights each period equally; an exponential moving average (EMA) gives more weight to recent prices. Crossovers between fast and slow averages are a widely used trend signal."] },
      { heading: "Relative Strength Index (RSI)", body: ["RSI is a momentum oscillator ranging from 0 to 100. Readings above 70 are often described as overbought and below 30 as oversold, though strong trends can keep RSI at extremes for extended periods."] },
    ],
  },
  {
    slug: "how-interest-rates-move-currencies",
    title: "How Interest Rates Move Currencies",
    excerpt: "Why central bank decisions are among the most important drivers of exchange rates.",
    category: "fundamental-analysis",
    level: "Intermediate",
    format: "Article",
    minutes: 7,
    date: "2026-11-03",
    hue: 30,
    sections: [
      { heading: "Rates and capital flows", body: ["Higher interest rates can attract capital seeking better returns, increasing demand for a currency. Markets react not only to rate changes but to expectations — guidance from central bankers can move prices as much as decisions themselves."] },
      { heading: "Key events to watch", body: ["Central bank meetings, inflation reports (CPI), employment data and GDP releases are all closely watched. Check the Economic Calendar for scheduled events and expect higher volatility and wider spreads around them."] },
    ],
  },
  {
    slug: "reading-the-economic-calendar",
    title: "Reading the Economic Calendar",
    excerpt: "How to interpret forecast, previous and actual figures and plan around high-impact events.",
    category: "fundamental-analysis",
    level: "Beginner",
    format: "Tutorial",
    minutes: 5,
    date: "2026-11-07",
    hue: 45,
    sections: [
      { heading: "Forecast vs actual", body: ["Markets price in expectations. When an actual figure differs materially from the consensus forecast, prices can move sharply. The 'previous' value provides context and is sometimes revised."] },
      { heading: "Managing event risk", body: ["Around high-impact releases, liquidity can thin and spreads can widen. Some traders reduce position size, widen stops or stay flat until volatility settles."] },
    ],
  },
  {
    slug: "managing-emotions-in-trading",
    title: "Managing Emotions in Trading",
    excerpt: "Fear, greed and overconfidence — practical habits for more disciplined decision-making.",
    category: "trading-psychology",
    level: "Beginner",
    format: "Article",
    minutes: 6,
    date: "2026-11-12",
    hue: 280,
    sections: [
      { heading: "Common biases", body: ["Loss aversion, confirmation bias and recency bias affect every trader. Recognising them is the first step to limiting their impact."] },
      { heading: "Building discipline", body: ["A written trading plan, pre-defined risk per trade and a trading journal help separate decisions from emotions."], list: ["Define entry, exit and risk before placing a trade", "Review every trade in a journal", "Take breaks after a series of losses"] },
    ],
  },
  {
    slug: "risk-management-essentials",
    title: "Risk Management Essentials for Forex Traders",
    excerpt: "Position sizing, stop-losses and leverage — the foundations of protecting your capital.",
    category: "risk-management",
    level: "Beginner",
    format: "Course lesson",
    minutes: 8,
    date: "2026-11-18",
    hue: 0,
    sections: [
      { heading: "Risk per trade", body: ["Many traders limit the amount they risk on a single trade to a small percentage of their account. This helps a series of losses remain survivable."] },
      { heading: "Stop-loss orders", body: ["A stop-loss order closes a position at a specified price to limit losses. Stops are not guaranteed: in fast markets or over gaps, your order may be filled at a worse price (slippage)."] },
      { heading: "Understanding leverage and margin", body: ["Leverage lets you control a larger position with a smaller deposit (margin). It magnifies losses as well as gains. If your equity falls below the required margin, positions may be closed automatically (margin close-out)."] },
      { heading: "Use the tools", body: ["Our Position Size Calculator and Margin Calculator help you translate risk rules into position sizes before you trade."] },
    ],
  },
  {
    slug: "position-sizing-explained",
    title: "Position Sizing: Turning Risk Rules into Lot Sizes",
    excerpt: "A step-by-step method for calculating position size from account balance, risk and stop distance.",
    category: "risk-management",
    level: "Intermediate",
    format: "Tutorial",
    minutes: 6,
    date: "2026-11-24",
    hue: 350,
    sections: [
      { heading: "The formula", body: ["Position size = (Account balance × Risk %) ÷ (Stop-loss in pips × Pip value per lot). For example, risking 1% of a USD 10,000 account with a 25-pip stop on EUR/USD (USD 10 per pip per lot) gives 100 ÷ 250 = 0.40 lots."] },
      { heading: "Why it matters", body: ["Sizing by risk keeps losses consistent regardless of how wide your stop is, so a wider stop simply means a smaller position."] },
    ],
  },
  {
    slug: "multi-timeframe-analysis",
    title: "Multi-Timeframe Analysis for Experienced Traders",
    excerpt: "Aligning higher-timeframe context with lower-timeframe execution.",
    category: "advanced-strategies",
    level: "Advanced",
    format: "Article",
    minutes: 10,
    date: "2026-12-01",
    hue: 190,
    sections: [
      { heading: "Top-down approach", body: ["Start on a higher timeframe to define the trend and key levels, then move to lower timeframes to refine entries. This helps avoid trading against dominant market structure."] },
      { heading: "Pitfalls", body: ["Conflicting signals across timeframes are common. A clear rule set for which timeframe takes precedence prevents analysis paralysis."] },
    ],
  },
  {
    slug: "weekly-market-insight-framework",
    title: "Market Insight: A Framework for the Week Ahead",
    excerpt: "How our analysts structure a weekly outlook — the events, levels and scenarios worth monitoring.",
    category: "fundamental-analysis",
    level: "Intermediate",
    format: "Market insight",
    minutes: 5,
    date: "2026-12-07",
    hue: 120,
    sections: [
      { heading: "Scenario thinking", body: ["Rather than predicting a single outcome, a weekly framework outlines scenarios: what would confirm the current trend, what would invalidate it and which scheduled events could act as catalysts."] },
      { heading: "Important", body: ["Market insights are general commentary for educational purposes and do not constitute investment advice or a recommendation to trade."] },
    ],
  },
];

export const pathway = [
  { step: 1, title: "Understand Forex", text: "What the currency market is and how it works.", href: "/education/what-is-forex-trading" },
  { step: 2, title: "Learn Currency Pairs", text: "Base vs quote, majors, minors and exotics.", href: "/education/understanding-currency-pairs" },
  { step: 3, title: "Understand Pips and Spreads", text: "Measuring moves and trading costs.", href: "/education/pips-spreads-and-lot-sizes" },
  { step: 4, title: "Learn Technical Analysis", text: "Trends, levels and chart reading.", href: "/education/introduction-to-technical-analysis" },
  { step: 5, title: "Understand Risk Management", text: "Leverage, margin and position sizing.", href: "/education/risk-management-essentials" },
  { step: 6, title: "Practise with a Demo Account", text: "Apply what you learn with virtual funds.", href: portal.signupUrl },
];

export const videoLessons = [
  { title: "Navigating your first trading platform", minutes: 12, category: "beginners" as EduCategory },
  { title: "Drawing support & resistance", minutes: 9, category: "technical-analysis" as EduCategory },
  { title: "Trading around central bank decisions", minutes: 14, category: "fundamental-analysis" as EduCategory },
  { title: "Building a written trading plan", minutes: 11, category: "trading-psychology" as EduCategory },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function categoryLabel(id: EduCategory) {
  return eduCategories.find((c) => c.id === id)?.label ?? id;
}
