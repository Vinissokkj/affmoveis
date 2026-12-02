import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomeMotion } from "@/components/home/HomeMotion";
import { JsonLd } from "@/components/JsonLd";
import { SmoothScroll } from "@/components/SmoothScroll";
import { openGraphBase, organizationJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Itálico só no hero da home: não pré-carrega nas demais páginas. */
const cormorantItalic = Cormorant_Garamond({
  variable: "--font-cormorant-italic",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  display: "swap",
  preload: false,
});

const descricao =
  "Indústria de mobiliário escolar e institucional, fabricante desde 1986. Conjuntos escolares e móveis para escolas, secretarias de educação e órgãos públicos.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AFFMOVEIS — Mobiliário escolar e institucional",
    template: "%s | AFFMOVEIS",
  },
  description: descricao,
  openGraph: {
    ...openGraphBase,
    url: "/",
    title: "AFFMOVEIS — Mobiliário escolar e institucional",
    description: descricao,
  },
  twitter: {
    card: "summary_large_image",
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${cormorant.variable} ${cormorantItalic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={organizationJsonLd()} />
        <HomeMotion />
        <SmoothScroll />
        <Header />
        <main id="conteudo" data-home-root="" className="relative flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
