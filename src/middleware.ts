import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { PREVIEW_COOKIE, verifySession } from "@/lib/session";

/** Protects the client area. Supports Supabase sessions, or signed preview sessions. */
export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  let authed = false;

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list) => list.forEach(({ name, value, options }) => res.cookies.set(name, value, options)),
      },
    });
    const { data } = await supabase.auth.getUser();
    authed = Boolean(data.user);
  } else {
    authed = Boolean(await verifySession(req.cookies.get(PREVIEW_COOKIE)?.value));
  }

  if (!authed) {
    const login = new URL("/login", req.url);
    login.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = { matcher: ["/dashboard/:path*"] };
