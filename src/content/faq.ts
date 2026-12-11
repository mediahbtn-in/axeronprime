import { company } from "./site";
export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  { q: "What is Forex trading?", a: "Forex (foreign exchange) trading is the buying and selling of currencies with the aim of profiting from changes in exchange rates. Currencies are traded in pairs, such as EUR/USD, on a global, decentralised market that operates 24 hours a day, five days a week." },
  { q: "How does Forex trading work?", a: "When you trade a currency pair you buy one currency and sell the other at the same time. If you expect the base currency to strengthen against the quote currency you buy (go long); if you expect it to weaken you sell (go short). With CFDs you speculate on the price change without owning the underlying currencies." },
  { q: "How much money do I need to start?", a: "You can open a demo account with virtual funds at no cost. Minimum deposits for live accounts are set out on our Trading Accounts page. Whatever the minimum, you should only trade with money you can afford to lose." },
  { q: "What is a trading spread?", a: "The spread is the difference between the bid (sell) price and the ask (buy) price of an instrument. It is a key trading cost. Spreads vary by instrument, account type and market conditions and can widen during periods of low liquidity or high volatility." },
  { q: "What is leverage?", a: "Leverage allows you to open a position larger than your deposit. For example, leverage of 1:30 means a deposit of 1,000 can control a position worth 30,000. Leverage magnifies both profits and losses, and maximum leverage depends on the instrument, your client classification and the rules of the relevant jurisdiction." },
  { q: "What is margin?", a: "Margin is the amount of money required to open and maintain a leveraged position. If your account equity falls below the required margin level, you may receive a margin call and positions may be closed automatically to limit further losses." },
  { q: "What is the difference between a Standard and Raw account?", a: "A Standard account includes the trading cost in a slightly wider spread with no separate commission on FX. A Raw (Pro) account offers raw spreads, where available, plus a fixed commission per lot traded. Which is more cost-effective depends on how and how often you trade." },
  { q: "Can beginners open a demo account?", a: "Yes. A demo account lets you practise with virtual funds, explore our platforms and test strategies without risking real money. Demo results are simulated and may not reflect live trading conditions such as slippage." },
  { q: "Which trading platforms are supported?", a: "We plan to support MetaTrader 4, MetaTrader 5, TradingView, cTrader and our browser-based Axeron WebTrader, across desktop, web and mobile. Availability is confirmed on each platform's page." },
  { q: "How do deposits and withdrawals work?", a: "Once your live account is verified you can fund it from the client portal by bank transfer, card or other supported methods. Withdrawals are returned to the original funding source where possible, in line with anti-money-laundering rules. Processing times are listed on the Trading Accounts page." },
  { q: "What are the risks of Forex trading?", a: "Leveraged Forex and CFD trading carries a high level of risk. Prices can move rapidly against you, losses can exceed your expectations, and in some circumstances you could lose more than your deposit. Please read our Risk Disclosure carefully before trading." },
  { q: "How can I contact customer support?", a: `You can reach our support team through the Contact page, by email at ${company.supportEmail}, or from the Support section of your client dashboard.` },
];

export const forexFaqs: Faq[] = [
  { q: "When is the Forex market open?", a: "The Forex market is open 24 hours a day from Sunday evening to Friday evening (UTC), moving through the Sydney, Tokyo, London and New York sessions. Liquidity is typically highest when the London and New York sessions overlap." },
  { q: "What moves currency prices?", a: "Interest rates, inflation, economic growth, employment data, central bank communication, political events and market sentiment all influence exchange rates." },
  { q: "What are swap (overnight) fees?", a: "If you hold a leveraged FX position open past the daily rollover time, a swap charge or credit is applied, reflecting the interest-rate differential between the two currencies plus a fee. Swap rates are shown in your trading platform." },
  { q: "Is Forex trading suitable for everyone?", a: "No. Leveraged trading is high risk and not suitable for all investors. You should understand how the products work, consider your financial situation and objectives, and only trade with money you can afford to lose." },
];
