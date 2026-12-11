export const tools = [
  { slug: "economic-calendar", name: "Economic Calendar", description: "Track scheduled economic releases, expected impact and forecasts.", icon: "calendar" },
  { slug: "trading-calculator", name: "Profit & Loss Calculator", description: "Estimate the profit or loss of a trade before you place it.", icon: "calculator" },
  { slug: "pip-calculator", name: "Pip Calculator", description: "Find the value of a pip in your account currency.", icon: "ruler" },
  { slug: "margin-calculator", name: "Margin Calculator", description: "Calculate the margin required to open a position.", icon: "gauge" },
  { slug: "position-size-calculator", name: "Position Size Calculator", description: "Size positions from your balance, risk and stop distance.", icon: "target" },
  { slug: "currency-converter", name: "Currency Converter", description: "Convert between major currencies using reference rates.", icon: "repeat" },
  { slug: "market-analysis", name: "Market Analysis", description: "Educational commentary and frameworks for the markets.", icon: "line" },
] as const;

/** Trading signals are NOT offered. Set to true only if a genuine, compliant service is launched. */
export const signalsSupported = false;

export type ToolSlug = (typeof tools)[number]["slug"];
