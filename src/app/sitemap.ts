import type { MetadataRoute } from "next";
import { produtos } from "@/content/products";
import { siteUrl } from "@/lib/seo";

/**
 * sitemap.xml — só páginas públicas que já existem.
 * /orcamento e /orcamento/enviado (dados do usuário) ficam de fora.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/produtos`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/produtos/destaques`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/orgaos-publicos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/qualidade`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/sobre`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/contato`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/privacidade`, changeFrequency: "yearly", priority: 0.3 },
    ...produtos.map((p) => ({
      url: `${siteUrl}/produtos/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
