import "server-only";
import type { SessionUser } from "./session";

/**
 * Client account model for the dashboard. Until the trading back-office / platform bridge is
 * integrated, live account data is NEVER simulated: live accounts show their real status only.
 * Demo accounts are explicitly virtual.
 */
export type ClientAccount = {
  id: string;
  kind: "demo" | "live";
  type: "Standard" | "Raw / Pro";
  platform: string;
  currency: string;
  status: "active" | "pending_verification" | "not_opened";
  // Monetary fields are only populated for demo (virtual) accounts or from a real back-office.
  balance: number | null;
  equity: number | null;
  usedMargin: number | null;
  freeMargin: number | null;
};

export const DEMO_START_BALANCE = 10_000;

export function accountsFor(user: SessionUser): ClientAccount[] {
  const suffix = user.id.replace(/-/g, "").slice(0, 6).toUpperCase();
  return [
    {
      id: `D-${suffix}`,
      kind: "demo",
      type: "Standard",
      platform: "MetaTrader 5",
      currency: "USD",
      status: "active",
      balance: DEMO_START_BALANCE,
      equity: DEMO_START_BALANCE,
      usedMargin: 0,
      freeMargin: DEMO_START_BALANCE,
    },
    {
      id: "—",
      kind: "live",
      type: "Standard",
      platform: "—",
      currency: "USD",
      status: user.accountIntent === "live" ? "pending_verification" : "not_opened",
      balance: null,
      equity: null,
      usedMargin: null,
      freeMargin: null,
    },
  ];
}

export function verificationSteps(user: SessionUser) {
  return [
    { id: "email", label: "Email address verified", done: user.emailVerified },
    { id: "profile", label: "Personal details", done: Boolean(user.name && user.country) },
    { id: "appropriateness", label: "Appropriateness assessment", done: false },
    { id: "identity", label: "Proof of identity (KYC)", done: false },
    { id: "address", label: "Proof of address", done: false },
  ];
}
