import type { MetadataRoute } from "next";
import { siteContent } from "@/content/site-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteContent.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteContent.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteContent.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
