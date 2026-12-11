import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/api/", "/auth/", "/verify-email", "/reset-password", "/forgot-password"] }],
    sitemap: new URL("/sitemap.xml", SITE_URL).toString(),
  };
}
