/**
 * Legal document TEMPLATES. These must be reviewed and finalised by qualified legal and
 * compliance counsel for the actual operating entity and jurisdiction before publication.
 */
import { company, regulatory } from "./site";

export type LegalDoc = { slug: string; title: string; summary: string; updated: string; sections: { id: string; heading: string; paragraphs: string[]; list?: string[] }[] };

const E = company.legalName;

export const legalDocs: LegalDoc[] = [
  {
    slug: "risk-disclosure",
    title: "Risk Disclosure",
    summary: "The key risks of trading leveraged products such as Forex and CFDs.",
    updated: "2026-12-01",
    sections: [
      { id: "general", heading: "1. General risk warning", paragraphs: ["Contracts for difference (CFDs) and rolling spot Forex are complex, leveraged instruments and come with a high risk of losing money rapidly. These products are not suitable for all investors. You should only trade with money you can afford to lose and should ensure you fully understand the risks involved, seeking independent advice if necessary.", "Nothing on this website constitutes investment advice, a recommendation or an offer to buy or sell any financial instrument."] },
      { id: "leverage", heading: "2. Leverage and margin", paragraphs: ["Leverage allows you to open positions significantly larger than the funds you deposit. While this can magnify gains, it equally magnifies losses. A small adverse price movement can result in a loss of some or all of your margin.", "Maximum leverage depends on the instrument, your client classification and the rules of the jurisdiction in which you are onboarded. Retail clients may be subject to leverage limits (for example, 1:30 on major currency pairs in some jurisdictions)."], list: ["Margin call: if your margin level falls below a set threshold, you may be notified and required to add funds or reduce positions.", "Margin close-out: if your margin level falls further, positions may be closed automatically, starting with the largest losing position, without further notice.", "Negative balance protection: where applicable to your client classification and jurisdiction, losses are limited to the funds in your account. Confirm whether this applies to you before trading."] },
      { id: "market", heading: "3. Market risk and volatility", paragraphs: ["Prices of financial instruments can move rapidly and unpredictably. Economic releases, central bank decisions, political events and periods of low liquidity can cause significant volatility, price gaps and wider spreads.", "Stop-loss orders are not guaranteed. In fast-moving markets, or when markets gap, your order may be executed at a worse price than requested (slippage)."] },
      { id: "ownership", heading: "4. No ownership of the underlying asset", paragraphs: ["When you trade CFDs you do not own or have any rights to the underlying asset (such as shares, commodities or cryptocurrencies). You are entering into an agreement with us based on the price movement of that asset."] },
      { id: "crypto", heading: "5. Cryptocurrency CFDs", paragraphs: ["Cryptocurrency CFDs are extremely volatile and speculative. Prices can be affected by regulatory action, technological failures, low liquidity and market manipulation. Trading conditions may change at short notice and these products may be unavailable in certain jurisdictions."] },
      { id: "costs", heading: "6. Costs and charges", paragraphs: ["Trading costs include spreads, commissions (where applicable), overnight financing (swap) and currency conversion charges. These costs reduce any returns and increase losses. Full details of costs are available on our Trading Accounts page and within your trading platform."] },
      { id: "technology", heading: "7. Technology and operational risk", paragraphs: ["Online trading relies on internet connectivity, software and hardware which may fail or be interrupted. Such failures could prevent you from placing, modifying or closing orders. Third-party platforms are subject to their providers' terms."] },
      { id: "demo", heading: "8. Demo accounts and past performance", paragraphs: ["Demo account results are simulated and do not reflect real trading conditions such as slippage, liquidity or emotional factors. Past performance and simulated results are not reliable indicators of future results."] },
      ...(regulatory.retailLossPercentage != null ? [{ id: "loss", heading: "9. Retail client outcomes", paragraphs: [`${regulatory.retailLossPercentage}% of retail investor accounts lose money when trading CFDs with this provider.`] }] : []),
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    summary: "The terms governing your use of this website and AXERON PRIME services.",
    updated: "2026-12-01",
    sections: [
      { id: "intro", heading: "1. Introduction", paragraphs: [`These Terms & Conditions govern your access to and use of the AXERON PRIME website and services, operated by ${E} ("we", "us", "our"). By using this website you agree to these terms. Separate Client Agreement terms will apply to any trading account opened with us.`] },
      { id: "eligibility", heading: "2. Eligibility", paragraphs: ["You must be at least 18 years old (or the age of majority in your jurisdiction) and legally permitted to use our services in your country of residence. Services are not offered in jurisdictions where they would be contrary to local law or regulation."] },
      { id: "accounts", heading: "3. Accounts and verification", paragraphs: ["You agree to provide accurate, complete and current information when registering and to keep it up to date. Live trading is only available after successful completion of identity verification (KYC), anti-money-laundering (AML) checks and an assessment of appropriateness. We may decline or close accounts at our discretion, in line with our legal obligations."] },
      { id: "security", heading: "4. Account security", paragraphs: ["You are responsible for keeping your login credentials confidential and for all activity under your account. Notify us immediately of any unauthorised use."] },
      { id: "info", heading: "5. Website information", paragraphs: ["Content on this website is general information only and does not constitute advice. Prices, market data and examples may be delayed, indicative or illustrative and are clearly labelled where applicable. We do not guarantee the accuracy or completeness of third-party data."] },
      { id: "ip", heading: "6. Intellectual property", paragraphs: ["The AXERON PRIME name, logo and website content are our property or licensed to us. Third-party trademarks, including MetaTrader, TradingView and cTrader, belong to their respective owners."] },
      { id: "liability", heading: "7. Limitation of liability", paragraphs: ["To the extent permitted by law, we are not liable for losses arising from your use of the website, reliance on its content, or any interruption or unavailability of the website."] },
      { id: "law", heading: "8. Governing law", paragraphs: [`These terms are governed by the laws of ${company.jurisdiction}.`] },
      { id: "contact", heading: "9. Contact", paragraphs: [`Questions about these terms can be sent to ${company.complianceEmail}.`] },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "How we collect, use, store and protect your personal data.",
    updated: "2026-12-01",
    sections: [
      { id: "controller", heading: "1. Who we are", paragraphs: [`${E} is the data controller responsible for your personal data collected through this website and our services.`] },
      { id: "data", heading: "2. Data we collect", paragraphs: ["We collect only the information we need to provide our services and meet our legal obligations:"], list: ["Identity and contact data: name, email address, phone number, country of residence.", "Account data: credentials (stored as salted hashes), account preferences and activity.", "Verification data (live accounts only): identity documents and checks processed via a secure, regulated verification provider.", "Technical data: IP address, browser type and device information, and cookies (see our Cookie Policy).", "Communications: messages you send us via forms, email or support channels."] },
      { id: "use", heading: "3. How we use your data", paragraphs: ["To create and manage your account; to verify your identity and comply with AML and other legal obligations; to provide customer support; to keep our services secure; and, with your consent, to send marketing communications and analyse website usage."] },
      { id: "sharing", heading: "4. Sharing your data", paragraphs: ["We share data only with service providers acting on our instructions (such as hosting, email, identity verification and payment providers), with regulators and authorities where required by law, and with professional advisers. We do not sell your personal data."] },
      { id: "retention", heading: "5. Retention", paragraphs: ["We retain personal data for as long as necessary for the purposes above and as required by applicable record-keeping laws, which may extend beyond the closure of your account."] },
      { id: "rights", heading: "6. Your rights", paragraphs: ["Depending on your jurisdiction, you may have the right to access, correct, delete, restrict or port your data, to object to processing, and to withdraw consent at any time. Contact us to exercise these rights. You may also have the right to complain to your local data protection authority."] },
      { id: "security", heading: "7. Security", paragraphs: ["We use technical and organisational measures including encryption in transit, access controls, rate limiting and secure credential storage to protect your data."] },
      { id: "contact", heading: "8. Contact", paragraphs: [`Privacy questions can be sent to ${company.complianceEmail}.`] },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    summary: "What cookies we use and how you can control them.",
    updated: "2026-12-01",
    sections: [
      { id: "what", heading: "1. What are cookies?", paragraphs: ["Cookies are small text files stored on your device that help websites function and provide information to site owners."] },
      { id: "types", heading: "2. Cookies we use", paragraphs: ["We group cookies into the following categories:"], list: ["Strictly necessary — required for security, authentication sessions and remembering your cookie choices. These cannot be switched off.", "Analytics — help us understand how visitors use the site. Used only with your consent.", "Marketing — help measure campaigns and show relevant content. Used only with your consent."] },
      { id: "control", heading: "3. Managing your preferences", paragraphs: ["You can change your choices at any time using the 'Cookie settings' link in the website footer. You can also block or delete cookies through your browser settings, although some parts of the site may then not work correctly."] },
      { id: "list", heading: "4. Cookies set by this website", paragraphs: ["ap_consent — stores your cookie preferences (necessary, 6 months). ap_preview_session / Supabase auth cookies — keep you signed in to the client area (necessary, session / up to 8 hours)."] },
    ],
  },
  {
    slug: "regulatory",
    title: "Regulatory Information",
    summary: "Our current regulatory status, client eligibility and leverage disclosures.",
    updated: "2026-12-01",
    sections: [
      { id: "status", heading: "1. Regulatory status", paragraphs: regulatory.isRegulated ? regulatory.licences.map((l) => `${l.entity} is authorised and regulated by ${l.regulator} under licence number ${l.licenceNumber}.`) : [regulatory.statusNotice, "Until the required authorisations are obtained, AXERON PRIME does not offer live trading, accept client deposits or provide regulated investment services. Demo accounts and educational resources are provided for information purposes only."] },
      { id: "entity", heading: "2. Operating entity", paragraphs: [`${company.brand} is a trading name of ${E}, registered in ${company.jurisdiction} (company number ${company.registrationNumber}), with its registered office at ${company.registeredAddress}.`] },
      { id: "eligibility", heading: "3. Client eligibility", paragraphs: ["To open a live account you must:"], list: ["Be at least 18 years old (or the age of majority in your country).", "Reside in a jurisdiction where our services are permitted.", "Pass identity verification (KYC) and anti-money-laundering checks.", "Complete an appropriateness assessment demonstrating sufficient knowledge and experience of leveraged products.", `We do not accept clients resident in: ${regulatory.restrictedJurisdictions}.`] },
      { id: "leverage", heading: "4. Leverage disclosures", paragraphs: ["Maximum leverage available to you will depend on the jurisdiction of the entity you are onboarded with, your client classification (retail or professional) and the instrument traded. Illustrative retail limits shown on this website are for information only and will be confirmed in your Client Agreement. Higher leverage increases the risk of rapid and substantial losses."] },
      { id: "margin", heading: "5. Margin trading warnings", paragraphs: ["Margin trading means you may be required to deposit additional funds at short notice to maintain your positions. If you do not, your positions may be closed at a loss. Margin requirements may be increased without notice during periods of volatility, around weekends or major events."] },
      { id: "complaints", heading: "6. Complaints", paragraphs: [`If you are dissatisfied with our service, please contact ${company.complianceEmail}. Details of any external dispute resolution scheme will be published once applicable.`] },
    ],
  },
];

export function getLegalDoc(slug: string) {
  return legalDocs.find((d) => d.slug === slug);
}
