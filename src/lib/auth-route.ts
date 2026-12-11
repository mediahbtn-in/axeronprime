import "server-only";
import { NextResponse } from "next/server";
import { SITE_URL } from "@/content/site";
import { clientIp, rateLimit } from "./rate-limit";

export function originOf(req: Request) {
  const o = req.headers.get("origin");
  return o && /^https?:\/\//.test(o) ? o : SITE_URL;
}

/** Basic CSRF defence for JSON auth endpoints: require same-origin requests. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function guard(req: Request, bucket: string, limit: number, windowMs: number) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  if (!rateLimit(`${bucket}:${clientIp(req.headers)}`, limit, windowMs).ok) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Please wait a few minutes and try again." }, { status: 429 });
  }
  return null;
}

export async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    return null;
  }
}
