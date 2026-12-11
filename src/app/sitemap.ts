import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// sitemap.xml : les pages à faire connaître à Google (à envoyer dans Google Search Console)
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/boutique`, changeFrequency: "weekly", priority: 0.7 },
  ];
}
