import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** robots.txt — libera o site inteiro. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
