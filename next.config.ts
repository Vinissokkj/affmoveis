import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Permite abrir o servidor de desenvolvimento pelo celular na rede local (ex.: http://192.168.3.10:3000).
  // Sem isso o Next bloqueia os recursos de dev, a página não fica interativa e o menu não abre.
  // Só vale para `next dev`; não afeta o site publicado.
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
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
