/**
 * Signed session cookie used ONLY in preview mode (when Supabase is not configured).
 * Uses Web Crypto HMAC-SHA256 so it works in both the Edge (middleware) and Node runtimes.
 */
export const PREVIEW_COOKIE = "ap_preview_session";

export type Role = "client" | "admin";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  country?: string;
  phone?: string;
  accountIntent: "demo" | "live";
  role: Role;
  mode: "preview" | "supabase";
  emailVerified: boolean;
  createdAt: string;
};

function secret(): string | null {
  const s = process.env.AUTH_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV !== "production") return "dev-only-insecure-preview-secret-do-not-use-in-prod";
  return null;
}

const enc = new TextEncoder();

function b64url(bytes: Uint8Array | string) {
  const bin = typeof bytes === "string" ? bytes : String.fromCharCode(...bytes);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64url(s: string) {
  return atob(s.replace(/-/g, "+").replace(/_/g, "/"));
}

async function hmac(data: string, key: string) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(data));
  return b64url(new Uint8Array(sig));
}

export function previewModeAvailable() {
  return secret() !== null;
}

export async function signSession(user: SessionUser): Promise<string> {
  const key = secret();
  if (!key) throw new Error("AUTH_SECRET is not configured");
  const body = b64url(unescape(encodeURIComponent(JSON.stringify({ ...user, exp: Date.now() + 1000 * 60 * 60 * 8 }))));
  return `${body}.${await hmac(body, key)}`;
}

export async function verifySession(token: string | undefined): Promise<SessionUser | null> {
  if (!token) return null;
  const key = secret();
  if (!key) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = await hmac(body, key);
  if (expected.length !== sig.length) return null;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff !== 0) return null;
  try {
    const data = JSON.parse(decodeURIComponent(escape(fromB64url(body)))) as SessionUser & { exp: number };
    if (data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 8,
};
