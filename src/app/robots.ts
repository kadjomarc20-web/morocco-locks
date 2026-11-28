import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// robots.txt : tout le site est indexable, sauf l'admin et l'API
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }, sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl };
}
