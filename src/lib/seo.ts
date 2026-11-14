import { contato, empresa, isPendente } from "@/content/site";

/**
 * Endereço público do site (sem barra no final). Definido em NEXT_PUBLIC_SITE_URL
 * quando o domínio estiver confirmado; até lá, usa o endereço local.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/**
 * Campos fixos do Open Graph. O Next substitui (não mescla) `openGraph` de uma página,
 * então páginas que definem o seu próprio devem espalhar esta base.
 */
export const openGraphBase = { type: "website" as const, locale: "pt_BR", siteName: "AFFMOVEIS" };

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
    description: `Indústria de mobiliário escolar e institucional em ${empresa.cidade} (${empresa.uf}), fabricante desde ${empresa.fundacao}.`,
    foundingDate: "1996-08-23",
    address: {
      "@type": "PostalAddress",
      streetAddress: empresa.endereco.logradouro,
      postalCode: empresa.endereco.cep,
      addressLocality: empresa.cidade,
      addressRegion: empresa.uf,
      addressCountry: "BR",
    },
    ...(isPendente(contato.telefone) ? {} : { telephone: contato.telefone }),
    ...(isPendente(contato.email) ? {} : { email: contato.email }),
    ...(isPendente(empresa.cnpj) ? {} : { taxID: empresa.cnpj }),
  };
}
