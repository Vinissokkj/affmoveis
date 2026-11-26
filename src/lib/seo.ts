import { contato, empresa, isPendente } from "@/content/site";

/**
 * Endereço público do site (sem barra no final). Definido em NEXT_PUBLIC_SITE_URL
 * quando o domínio estiver confirmado; até lá, usa as URLs do sistema da Vercel e, por fim, o endereço local.
 * Só é usado em código de servidor (as variáveis da Vercel não existem no cliente).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

/**
 * Campos fixos do Open Graph. O Next substitui (não mescla) `openGraph` de uma página,
 * então páginas que definem o seu próprio devem espalhar esta base.
 */
export const openGraphBase = {
  type: "website" as const,
  locale: "pt_BR",
  siteName: "AFFMOVEIS",
  images: [
    {
      url: "/images/og-affmoveis.jpg",
      width: 1200,
      height: 630,
      alt: "AFFMOVEIS — Mobiliário escolar e institucional",
    },
  ],
};

/** Remove placeholders "[confirmar…]" de textos usados em meta tags e dados estruturados. */
export const semPlaceholders = (texto: string) =>
  texto.replace(/\s*\[[^\]]*\]/g, "").replace(/\s{2,}/g, " ").trim();

/** Serializa JSON-LD com "<" escapado (recomendação da documentação do Next.js contra XSS). */
export const jsonLdSeguro = (dados: object) => JSON.stringify(dados).replace(/</g, "\\u003c");

/** Dados estruturados da empresa. Campos pendentes (telefone, e-mail, CNPJ) ficam de fora. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: empresa.nome,
    legalName: empresa.razaoSocial,
    alternateName: empresa.nomeFantasiaCadastro,
    url: siteUrl,
    logo: `${siteUrl}/images/logo-aff.webp`,
    description: `Indústria de mobiliário escolar e institucional, fabricante desde ${empresa.fundacao}.`,
    foundingDate: "1986",
    ...(isPendente(contato.telefone) ? {} : { telephone: contato.telefone }),
    contactPoint: contato.telefones.map((telefone) => ({
      "@type": "ContactPoint",
      telephone: `+55${telefone.replace(/\D/g, "")}`,
      contactType: "sales",
    })),
    ...(isPendente(contato.email) ? {} : { email: contato.email }),
    ...(isPendente(empresa.cnpj) ? {} : { taxID: empresa.cnpj }),
  };
}
