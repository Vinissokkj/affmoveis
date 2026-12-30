import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const isPreview = process.env.VERCEL_ENV === "preview";

// CSP sem nonce: com cacheComponents/PPR as páginas são estáticas, e nonce exigiria renderização dinâmica.
// Em previews, libera a barra de comentários da Vercel (vercel.live).
const vercelLive = isPreview ? " https://vercel.live" : "";
const cspHeader = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${vercelLive}`,
  `style-src 'self' 'unsafe-inline'${vercelLive}`,
  `img-src 'self' data: blob:${vercelLive}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}${isPreview ? " https://vercel.live wss://ws-us3.pusher.com" : ""}`,
  `frame-src ${isPreview ? "https://vercel.live" : "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(process.env.VERCEL === "1" ? ["upgrade-insecure-requests"] : []),
].join("; ");

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  // Permite abrir o servidor de desenvolvimento pelo celular na rede local (ex.: http://192.168.3.10:3000).
  // Sem isso o Next bloqueia os recursos de dev, a página não fica interativa e o menu não abre.
  // Só vale para `next dev`; não afeta o site publicado.
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 7 dias: as imagens às vezes são substituídas mantendo o mesmo nome.
    minimumCacheTTL: 604800,
  },
  // Produtos removidos do catálogo: AFF 10 = AFF 22; AFF 107, 109, 101 e 25 não são fabricados; AFF 30 saiu da linha.
  async redirects() {
    return [
      { source: "/orgaos-publicos", destination: "/", permanent: true },
      // O carrinho de orçamento saiu do site em 30/12/2026.
      { source: "/orcamento/:caminho*", destination: "/contato", permanent: true },
      {
        source: "/produtos/aff-10-conjunto-hexagonal",
        destination: "/produtos/aff-22-conjunto-hexagonal-em-formica",
        permanent: true,
      },
      {
        source: "/produtos/aff-107-conjunto-retangular-em-formica",
        destination: "/produtos?categoria=conjunto-escolar",
        permanent: true,
      },
      {
        source: "/produtos/aff-109-conjunto-retangular-em-formica",
        destination: "/produtos?categoria=conjunto-escolar",
        permanent: true,
      },
      {
        source: "/produtos/aff-101-cadeira-em-resina-com-prancheta-em-formica",
        destination: "/produtos?categoria=cadeira-frontal",
        permanent: true,
      },
      {
        source: "/produtos/aff-25-conjunto-refeitorio-com-encosto",
        destination: "/produtos?categoria=refeitorio",
        permanent: true,
      },
      {
        source: "/produtos/aff-30-conjunto-refeitorio-com-banco-acoplado",
        destination: "/produtos?categoria=refeitorio",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: cspHeader },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          // Sem includeSubDomains até o domínio final ser configurado.
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
