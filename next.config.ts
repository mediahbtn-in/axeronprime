import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

/**
 * Client accounts are handled by the AXERON PRIME client portal (CRM) at portal.axeronprime.com.
 * The website's own /login, /register and /dashboard pages redirect there. Override the URLs
 * with NEXT_PUBLIC_PORTAL_LOGIN_URL / NEXT_PUBLIC_PORTAL_SIGNUP_URL in the hosting environment (then redeploy).
 */
const PORTAL_LOGIN_URL = process.env.NEXT_PUBLIC_PORTAL_LOGIN_URL || "https://portal.axeronprime.com/login";
const PORTAL_SIGNUP_URL = process.env.NEXT_PUBLIC_PORTAL_SIGNUP_URL || "https://portal.axeronprime.com/signup";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    const toLogin = ["/login", "/forgot-password", "/reset-password", "/verify-email", "/dashboard", "/dashboard/:path*"];
    return [
      { source: "/register", destination: PORTAL_SIGNUP_URL, permanent: false },
      ...toLogin.map((source) => ({ source, destination: PORTAL_LOGIN_URL, permanent: false })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
