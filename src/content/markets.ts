/**
 * Instrument catalogue.
 *
 * `sample` values are ILLUSTRATIVE SAMPLE DATA used only when no market data provider is
 * configured. They are not live or historical prices and must always be shown with a
 * "Sample data" label (the UI does this automatically via `MarketSource`).
 *
 * Trading specifications (spreads, minimum size, margin) are placeholders pending approval of
 * the final product schedule and should be edited through the CMS.
 */

export type MarketCategory = "forex" | "commodities" | "indices" | "shares" | "crypto";

export type Instrument = {
  slug: string;
  symbol: string;
  name: string;
  category: MarketCategory;
  forexGroup?: "major" | "minor" | "exotic";
  base: string;
  quote: string;
  digits: number;
  pipSize: number;
  contractSize: number;
  contractUnit: string;
  typicalSpread: number; // in pips/points, Standard account (illustrative)
  minTrade: number; // lots
  marginRate: number; // illustrative retail margin requirement, e.g. 0.0333 = 3.33% (1:30)
  hours: string;
  providerSymbol: string; // symbol format for the market data provider (Twelve Data)
  description: string;
  sample: { bid: number; ask: number; changePct: number };
};

export const categoryLabels: Record<MarketCategory, string> = {
  forex: "Forex",
  commodities: "Commodities",
  indices: "Indices",
  shares: "Shares",
  crypto: "Cryptocurrencies",
};

const FX_HOURS = "Sunday 22:05 – Friday 21:55 (UTC), 24 hours a day";

export const instruments: Instrument[] = [
  // ---- Forex majors
  { slug: "eur-usd", symbol: "EUR/USD", name: "Euro / US Dollar", category: "forex", forexGroup: "major", base: "EUR", quote: "USD", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "EUR", typicalSpread: 1.0, minTrade: 0.01, marginRate: 1 / 30, hours: FX_HOURS, providerSymbol: "EUR/USD", description: "The world's most traded currency pair, reflecting the relative value of the euro and the US dollar.", sample: { bid: 1.08412, ask: 1.08422, changePct: 0.18 } },
  { slug: "gbp-usd", symbol: "GBP/USD", name: "British Pound / US Dollar", category: "forex", forexGroup: "major", base: "GBP", quote: "USD", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "GBP", typicalSpread: 1.2, minTrade: 0.01, marginRate: 1 / 30, hours: FX_HOURS, providerSymbol: "GBP/USD", description: "Known as 'Cable', GBP/USD is driven by UK and US monetary policy and economic data.", sample: { bid: 1.26735, ask: 1.26747, changePct: -0.12 } },
  { slug: "usd-jpy", symbol: "USD/JPY", name: "US Dollar / Japanese Yen", category: "forex", forexGroup: "major", base: "USD", quote: "JPY", digits: 3, pipSize: 0.01, contractSize: 100000, contractUnit: "USD", typicalSpread: 1.1, minTrade: 0.01, marginRate: 1 / 30, hours: FX_HOURS, providerSymbol: "USD/JPY", description: "A highly liquid pair sensitive to interest-rate differentials between the US and Japan.", sample: { bid: 151.284, ask: 151.295, changePct: 0.27 } },
  { slug: "aud-usd", symbol: "AUD/USD", name: "Australian Dollar / US Dollar", category: "forex", forexGroup: "major", base: "AUD", quote: "USD", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "AUD", typicalSpread: 1.1, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "AUD/USD", description: "A commodity-linked currency pair often influenced by Chinese demand and metals prices.", sample: { bid: 0.65812, ask: 0.65823, changePct: -0.21 } },
  { slug: "usd-chf", symbol: "USD/CHF", name: "US Dollar / Swiss Franc", category: "forex", forexGroup: "major", base: "USD", quote: "CHF", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "USD", typicalSpread: 1.4, minTrade: 0.01, marginRate: 1 / 30, hours: FX_HOURS, providerSymbol: "USD/CHF", description: "The Swiss franc is traditionally viewed as a safe-haven currency during periods of uncertainty.", sample: { bid: 0.88214, ask: 0.88228, changePct: 0.05 } },
  { slug: "usd-cad", symbol: "USD/CAD", name: "US Dollar / Canadian Dollar", category: "forex", forexGroup: "major", base: "USD", quote: "CAD", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "USD", typicalSpread: 1.4, minTrade: 0.01, marginRate: 1 / 30, hours: FX_HOURS, providerSymbol: "USD/CAD", description: "Nicknamed the 'Loonie', this pair is closely linked to crude oil prices.", sample: { bid: 1.36521, ask: 1.36535, changePct: -0.08 } },
  { slug: "nzd-usd", symbol: "NZD/USD", name: "New Zealand Dollar / US Dollar", category: "forex", forexGroup: "major", base: "NZD", quote: "USD", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "NZD", typicalSpread: 1.5, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "NZD/USD", description: "The 'Kiwi' is influenced by agricultural exports and Reserve Bank of New Zealand policy.", sample: { bid: 0.60431, ask: 0.60446, changePct: 0.11 } },
  // ---- Forex minors
  { slug: "eur-gbp", symbol: "EUR/GBP", name: "Euro / British Pound", category: "forex", forexGroup: "minor", base: "EUR", quote: "GBP", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "EUR", typicalSpread: 1.4, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "EUR/GBP", description: "A cross pair reflecting the economic relationship between the eurozone and the UK.", sample: { bid: 0.85541, ask: 0.85555, changePct: 0.29 } },
  { slug: "eur-jpy", symbol: "EUR/JPY", name: "Euro / Japanese Yen", category: "forex", forexGroup: "minor", base: "EUR", quote: "JPY", digits: 3, pipSize: 0.01, contractSize: 100000, contractUnit: "EUR", typicalSpread: 1.6, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "EUR/JPY", description: "A popular yen cross often used as a gauge of global risk sentiment.", sample: { bid: 164.012, ask: 164.028, changePct: 0.44 } },
  { slug: "gbp-jpy", symbol: "GBP/JPY", name: "British Pound / Japanese Yen", category: "forex", forexGroup: "minor", base: "GBP", quote: "JPY", digits: 3, pipSize: 0.01, contractSize: 100000, contractUnit: "GBP", typicalSpread: 2.2, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "GBP/JPY", description: "A volatile cross pair favoured by traders seeking larger intraday ranges.", sample: { bid: 191.731, ask: 191.753, changePct: 0.15 } },
  { slug: "aud-jpy", symbol: "AUD/JPY", name: "Australian Dollar / Japanese Yen", category: "forex", forexGroup: "minor", base: "AUD", quote: "JPY", digits: 3, pipSize: 0.01, contractSize: 100000, contractUnit: "AUD", typicalSpread: 1.9, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "AUD/JPY", description: "A classic risk-sentiment barometer pairing a commodity currency with a safe haven.", sample: { bid: 99.562, ask: 99.581, changePct: 0.06 } },
  // ---- Forex exotics
  { slug: "usd-mxn", symbol: "USD/MXN", name: "US Dollar / Mexican Peso", category: "forex", forexGroup: "exotic", base: "USD", quote: "MXN", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "USD", typicalSpread: 35, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "USD/MXN", description: "An emerging-market pair with wider spreads and higher volatility than the majors.", sample: { bid: 17.0521, ask: 17.0556, changePct: -0.34 } },
  { slug: "usd-zar", symbol: "USD/ZAR", name: "US Dollar / South African Rand", category: "forex", forexGroup: "exotic", base: "USD", quote: "ZAR", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "USD", typicalSpread: 70, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "USD/ZAR", description: "The rand is sensitive to commodity prices and global risk appetite.", sample: { bid: 18.3412, ask: 18.3482, changePct: 0.41 } },
  { slug: "usd-sgd", symbol: "USD/SGD", name: "US Dollar / Singapore Dollar", category: "forex", forexGroup: "exotic", base: "USD", quote: "SGD", digits: 5, pipSize: 0.0001, contractSize: 100000, contractUnit: "USD", typicalSpread: 18, minTrade: 0.01, marginRate: 1 / 20, hours: FX_HOURS, providerSymbol: "USD/SGD", description: "The Singapore dollar is managed against a trade-weighted basket by the MAS.", sample: { bid: 1.34411, ask: 1.34429, changePct: -0.03 } },
  // ---- Commodities
  { slug: "xau-usd", symbol: "XAU/USD", name: "Gold / US Dollar", category: "commodities", base: "XAU", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 100, contractUnit: "troy oz", typicalSpread: 25, minTrade: 0.01, marginRate: 1 / 20, hours: "Monday 23:01 – Friday 21:58 (UTC), daily break 21:59–23:01", providerSymbol: "XAU/USD", description: "Spot gold, traditionally viewed as a store of value and inflation hedge.", sample: { bid: 2338.45, ask: 2338.7, changePct: 0.62 } },
  { slug: "xag-usd", symbol: "XAG/USD", name: "Silver / US Dollar", category: "commodities", base: "XAG", quote: "USD", digits: 3, pipSize: 0.001, contractSize: 5000, contractUnit: "troy oz", typicalSpread: 25, minTrade: 0.01, marginRate: 1 / 10, hours: "Monday 23:01 – Friday 21:58 (UTC), daily break 21:59–23:01", providerSymbol: "XAG/USD", description: "Spot silver, a precious metal with significant industrial demand.", sample: { bid: 27.412, ask: 27.437, changePct: 1.04 } },
  { slug: "wti-oil", symbol: "WTI", name: "US Crude Oil (WTI)", category: "commodities", base: "WTI", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 1000, contractUnit: "barrels", typicalSpread: 3, minTrade: 0.01, marginRate: 1 / 10, hours: "Monday 23:01 – Friday 21:58 (UTC), daily break 21:59–23:01", providerSymbol: "WTI/USD", description: "West Texas Intermediate crude oil, the US benchmark for oil prices.", sample: { bid: 78.41, ask: 78.44, changePct: -0.87 } },
  { slug: "brent-oil", symbol: "BRENT", name: "UK Brent Crude Oil", category: "commodities", base: "BRENT", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 1000, contractUnit: "barrels", typicalSpread: 3, minTrade: 0.01, marginRate: 1 / 10, hours: "Monday 01:01 – Friday 21:58 (UTC), daily break 21:59–01:01", providerSymbol: "XBR/USD", description: "Brent crude, the global benchmark for internationally traded oil.", sample: { bid: 82.67, ask: 82.7, changePct: -0.71 } },
  { slug: "natgas", symbol: "NATGAS", name: "Natural Gas", category: "commodities", base: "NG", quote: "USD", digits: 3, pipSize: 0.001, contractSize: 10000, contractUnit: "MMBtu", typicalSpread: 8, minTrade: 0.01, marginRate: 1 / 10, hours: "Monday 23:01 – Friday 21:58 (UTC), daily break 21:59–23:01", providerSymbol: "NG/USD", description: "US natural gas, a highly seasonal and weather-sensitive energy market.", sample: { bid: 2.412, ask: 2.42, changePct: 2.13 } },
  // ---- Indices
  { slug: "us30", symbol: "US30", name: "Wall Street 30", category: "indices", base: "US30", quote: "USD", digits: 1, pipSize: 1, contractSize: 1, contractUnit: "index point", typicalSpread: 2.4, minTrade: 0.1, marginRate: 1 / 20, hours: "Monday 23:01 – Friday 21:15 (UTC), daily break 21:15–23:01", providerSymbol: "DJI", description: "A CFD tracking 30 large US blue-chip companies.", sample: { bid: 38902.4, ask: 38904.8, changePct: 0.35 } },
  { slug: "nas100", symbol: "NAS100", name: "US Tech 100", category: "indices", base: "NAS100", quote: "USD", digits: 1, pipSize: 1, contractSize: 1, contractUnit: "index point", typicalSpread: 1.5, minTrade: 0.1, marginRate: 1 / 20, hours: "Monday 23:01 – Friday 21:15 (UTC), daily break 21:15–23:01", providerSymbol: "NDX", description: "A CFD tracking 100 of the largest non-financial companies listed on the Nasdaq.", sample: { bid: 18215.6, ask: 18217.1, changePct: 0.92 } },
  { slug: "spx500", symbol: "SPX500", name: "US 500", category: "indices", base: "SPX500", quote: "USD", digits: 1, pipSize: 1, contractSize: 1, contractUnit: "index point", typicalSpread: 0.6, minTrade: 0.1, marginRate: 1 / 20, hours: "Monday 23:01 – Friday 21:15 (UTC), daily break 21:15–23:01", providerSymbol: "SPX", description: "A CFD tracking 500 leading US companies across all sectors.", sample: { bid: 5204.3, ask: 5204.9, changePct: 0.48 } },
  { slug: "ger40", symbol: "GER40", name: "Germany 40", category: "indices", base: "GER40", quote: "EUR", digits: 1, pipSize: 1, contractSize: 1, contractUnit: "index point", typicalSpread: 1.2, minTrade: 0.1, marginRate: 1 / 20, hours: "Monday 00:15 – Friday 21:00 (UTC)", providerSymbol: "DAX", description: "A CFD tracking 40 of the largest companies listed in Frankfurt.", sample: { bid: 18102.5, ask: 18103.7, changePct: -0.22 } },
  { slug: "uk100", symbol: "UK100", name: "UK 100", category: "indices", base: "UK100", quote: "GBP", digits: 1, pipSize: 1, contractSize: 1, contractUnit: "index point", typicalSpread: 1.0, minTrade: 0.1, marginRate: 1 / 20, hours: "Monday 00:00 – Friday 21:00 (UTC)", providerSymbol: "FTSE", description: "A CFD tracking 100 large companies listed on the London Stock Exchange.", sample: { bid: 7931.2, ask: 7932.2, changePct: 0.14 } },
  // ---- Shares
  { slug: "aapl", symbol: "AAPL", name: "Apple Inc.", category: "shares", base: "AAPL", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 1, contractUnit: "share", typicalSpread: 12, minTrade: 1, marginRate: 1 / 5, hours: "US market hours: 14:30 – 21:00 (UTC)", providerSymbol: "AAPL", description: "Share CFD on Apple, the consumer technology company.", sample: { bid: 171.22, ask: 171.34, changePct: -0.41 } },
  { slug: "msft", symbol: "MSFT", name: "Microsoft Corp.", category: "shares", base: "MSFT", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 1, contractUnit: "share", typicalSpread: 15, minTrade: 1, marginRate: 1 / 5, hours: "US market hours: 14:30 – 21:00 (UTC)", providerSymbol: "MSFT", description: "Share CFD on Microsoft, the software and cloud computing company.", sample: { bid: 420.15, ask: 420.3, changePct: 0.67 } },
  { slug: "nvda", symbol: "NVDA", name: "NVIDIA Corp.", category: "shares", base: "NVDA", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 1, contractUnit: "share", typicalSpread: 30, minTrade: 1, marginRate: 1 / 5, hours: "US market hours: 14:30 – 21:00 (UTC)", providerSymbol: "NVDA", description: "Share CFD on NVIDIA, the semiconductor and accelerated computing company.", sample: { bid: 881.4, ask: 881.7, changePct: 1.86 } },
  { slug: "tsla", symbol: "TSLA", name: "Tesla Inc.", category: "shares", base: "TSLA", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 1, contractUnit: "share", typicalSpread: 20, minTrade: 1, marginRate: 1 / 5, hours: "US market hours: 14:30 – 21:00 (UTC)", providerSymbol: "TSLA", description: "Share CFD on Tesla, the electric vehicle and energy company.", sample: { bid: 172.82, ask: 173.02, changePct: -1.24 } },
  { slug: "amzn", symbol: "AMZN", name: "Amazon.com Inc.", category: "shares", base: "AMZN", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 1, contractUnit: "share", typicalSpread: 14, minTrade: 1, marginRate: 1 / 5, hours: "US market hours: 14:30 – 21:00 (UTC)", providerSymbol: "AMZN", description: "Share CFD on Amazon, the e-commerce and cloud services company.", sample: { bid: 178.35, ask: 178.49, changePct: 0.33 } },
  // ---- Crypto
  { slug: "btc-usd", symbol: "BTC/USD", name: "Bitcoin / US Dollar", category: "crypto", base: "BTC", quote: "USD", digits: 2, pipSize: 1, contractSize: 1, contractUnit: "BTC", typicalSpread: 30, minTrade: 0.01, marginRate: 1 / 2, hours: "24/7 (brief weekend maintenance windows may apply)", providerSymbol: "BTC/USD", description: "Bitcoin CFD — the largest cryptocurrency by market capitalisation. Crypto CFDs are extremely volatile.", sample: { bid: 66420.5, ask: 66450.5, changePct: 2.41 } },
  { slug: "eth-usd", symbol: "ETH/USD", name: "Ethereum / US Dollar", category: "crypto", base: "ETH", quote: "USD", digits: 2, pipSize: 0.1, contractSize: 1, contractUnit: "ETH", typicalSpread: 25, minTrade: 0.1, marginRate: 1 / 2, hours: "24/7 (brief weekend maintenance windows may apply)", providerSymbol: "ETH/USD", description: "Ethereum CFD — the native token of the Ethereum smart-contract network.", sample: { bid: 3281.4, ask: 3283.9, changePct: 1.72 } },
  { slug: "sol-usd", symbol: "SOL/USD", name: "Solana / US Dollar", category: "crypto", base: "SOL", quote: "USD", digits: 2, pipSize: 0.01, contractSize: 1, contractUnit: "SOL", typicalSpread: 15, minTrade: 1, marginRate: 1 / 2, hours: "24/7 (brief weekend maintenance windows may apply)", providerSymbol: "SOL/USD", description: "Solana CFD — a high-throughput blockchain network token.", sample: { bid: 148.21, ask: 148.36, changePct: -2.05 } },
];

export const homeMarketSymbols = ["eur-usd", "gbp-usd", "usd-jpy", "aud-usd", "usd-chf", "xau-usd", "btc-usd", "us30", "nas100"];

export function getInstrument(slug: string) {
  return instruments.find((i) => i.slug === slug);
}

export const SAMPLE_AS_OF = "Illustrative sample snapshot — not a real market price";
