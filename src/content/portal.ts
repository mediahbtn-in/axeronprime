/**
 * AXERON PRIME client portal (CRM). Client login, registration, KYC, funding and account
 * management all happen there. Override with NEXT_PUBLIC_PORTAL_LOGIN_URL /
 * NEXT_PUBLIC_PORTAL_SIGNUP_URL in the hosting environment, then redeploy.
 */
export const portal = {
  loginUrl: process.env.NEXT_PUBLIC_PORTAL_LOGIN_URL || "https://portal.axeronprime.com/login",
  signupUrl: process.env.NEXT_PUBLIC_PORTAL_SIGNUP_URL || "https://portal.axeronprime.com/signup",
};
