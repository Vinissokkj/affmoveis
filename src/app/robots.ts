import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** robots.txt — libera o site e bloqueia páginas sem valor de busca. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/orcamento"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
