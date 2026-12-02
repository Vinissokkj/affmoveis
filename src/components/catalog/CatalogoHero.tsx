"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "@/components/Breadcrumb";
import { classeCondensada, classeSerifItalica, TituloContraste } from "@/components/catalog/TituloContraste";
import { AdicionarOrcamento } from "@/components/product/AdicionarOrcamento";
import { Container } from "@/components/ui/Container";
import { getProduto, linhas, produtoHref, produtos } from "@/content/products";
import { empresa } from "@/content/site";
import { cn } from "@/lib/cn";

/* Recortes com transparência da Home: cada slug do catálogo aponta para o seu recorte. */
const CARD = {
  slug: "aff-05-conjunto-retangular-em-resina-empilhavel",
  recorte: "/images/home/destaque-aff05.webp",
};
const MINI_A = {
  slug: "aff-18-cadeira-universitaria-com-prancheta-em-resina",
  recorte: "/images/home/hero-aff18-frente.webp",
};
const MINI_B = { slug: "aff-08-conjunto-cirandinha", recorte: "/images/home/destaque-aff08.webp" };

const MICRO = "text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-deep/80";

function BotaoPdf({ className }: { className?: string }) {
  return (
    <a
      href={empresa.catalogoPdf}
      target="_blank"
      rel="noopener noreferrer"
      download
      aria-label="Baixar catálogo AFFMOVEIS em PDF (abre em nova aba)"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-xs rounded-full border border-brand bg-page/80 px-md text-sm whitespace-nowrap font-semibold text-link transition-colors hover:bg-sky hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        className,
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
      </svg>
      Baixar catálogo (PDF)
    </a>
  );
}

/** Miniatura flutuante de outro produto (leva à ficha). */
function Mini({
  item,
  className,
  y,
  delay,
  parar,
}: {
  item: { slug: string; recorte: string };
  className: string;
  y: MotionValue<number>;
  delay: number;
  parar: boolean;
}) {
  const p = getProduto(item.slug);
  if (!p) return null;
  return (
    <motion.div style={{ y }} className={cn("absolute z-20", className)}>
      <motion.div
        data-reveal=""
        initial={{ opacity: 0, scale: 0.85 }}
        animate={parar ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -9, 0] }}
        transition={{
          opacity: { duration: 0.7, delay },
          scale: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
          y: { duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut", delay },
        }}
      >
        <Link
          href={produtoHref(p.slug)}
          className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-brand/20 bg-gradient-to-br from-sky-soft to-sky-strong shadow-[var(--shadow-card-blue)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <Image
            src={item.recorte}
            alt=""
            fill
            sizes="(min-width: 1024px) 150px, 90px"
            className="object-contain p-2xs transition-transform duration-500 group-hover:scale-110"
          />
          <span className="sr-only">
            Ver {p.codigo} — {p.nome}
          </span>
        </Link>
      </motion.div>
    </motion.div>
  );
}

/** Herói editorial do catálogo (único h1 da página): palco com produto, cards flutuantes e parallax. */
export function CatalogoHero() {
  const palco = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: palco, offset: ["start end", "end start"] });
  const yCentro = useTransform(scrollYProgress, [0, 1], [30, -50]);
  const yCard = useTransform(scrollYProgress, [0, 1], [70, -90]);
  const yMiniA = useTransform(scrollYProgress, [0, 1], [-30, 70]);
  const yMiniB = useTransform(scrollYProgress, [0, 1], [50, -60]);
  const yPalavra = useTransform(scrollYProgress, [0, 1], [-30, 40]);
  const zero = useTransform(scrollYProgress, () => 0);

  const card = getProduto(CARD.slug);

  return (
    <header data-tone="light" className="brand-page-header cat-hero relative overflow-hidden print:hidden">
      <Container className="relative pt-md pb-lg lg:pt-lg">
        <Breadcrumb onColor items={[{ label: "Início", href: "/" }, { label: "Produtos" }]} className="relative z-30" />

        <div ref={palco} className="relative mt-sm h-[600px] sm:h-[620px] lg:h-[600px]">
          {/* Palavra gigante de fundo */}
          <motion.span
            aria-hidden="true"
            style={{ y: reduzir ? zero : yPalavra }}
            className={cn(
              classeCondensada,
              "cat-giant absolute inset-x-0 top-[36%] z-0 text-center text-[clamp(7rem,28vw,24rem)] text-brand-deep/[0.07] uppercase",
            )}
          >
            AFFMOVEIS
          </motion.span>

          {/* Título em contraste */}
          <div className="relative z-10 max-w-[760px]">
            <TituloContraste as="h1" tamanho="hero" pequeno="o nosso" grande="Catálogo" />
            <p className={cn(MICRO, "mt-sm sm:mt-md")}>Fabricante desde 1986</p>
          </div>

          {/* Micro-textos nos cantos (telas médias e grandes) */}
          <p className={cn(MICRO, "absolute top-2 right-0 z-10 hidden text-right sm:block")}>
            Do maternal
            <br />
            ao universitário
          </p>
          <p className={cn(MICRO, "absolute bottom-1 left-0 z-10 hidden sm:block")}>
            {produtos.length} produtos · {linhas.length} linhas
          </p>
          <p
            className={cn(
              classeSerifItalica,
              "absolute top-[44%] left-0 z-10 hidden max-w-[11rem] text-[1.75rem] leading-[1.1] text-brand-deep italic lg:block",
            )}
          >
            o móvel certo
            <br />
            para cada fase.
          </p>

          {/* Produto em destaque */}
          <motion.div
            style={{ y: reduzir ? zero : yCentro }}
            className="absolute bottom-[165px] left-1/2 z-10 h-[300px] w-[min(88vw,340px)] -translate-x-1/2 sm:bottom-6 sm:h-[430px] sm:w-[480px] lg:h-[470px] lg:w-[560px]"
          >
            <motion.div
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative size-full drop-shadow-[0_28px_28px_rgb(11_42_74/0.25)]"
            >
              <Image
                src="/images/home/hero-aff03-catalogo.webp"
                alt="Cadeira escolar com prancheta regulável, modelo AFF 03"
                fill
                preload
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 480px, 340px"
                className="object-contain"
              />
            </motion.div>
          </motion.div>

          {/* Miniaturas flutuantes */}
          <Mini
            item={MINI_B}
            y={reduzir ? zero : yMiniB}
            delay={0.5}
            parar={reduzir}
            className="top-[40%] left-0 w-[84px] sm:top-[52%] sm:left-[3%] sm:w-[116px] lg:left-[12%] lg:w-[130px]"
          />
          <Mini
            item={MINI_A}
            y={reduzir ? zero : yMiniA}
            delay={0.8}
            parar={reduzir}
            className="top-[24%] right-0 w-[84px] sm:top-[11%] sm:right-[3%] sm:w-[116px] lg:top-[24%] lg:right-[1%] lg:w-[130px]"
          />

          {/* Card flutuante de produto */}
          {card && (
            <motion.div
              style={{ y: reduzir ? zero : yCard }}
              className="absolute right-0 bottom-0 left-0 z-30 sm:left-auto sm:right-[2%] sm:bottom-6 sm:w-[236px] lg:right-[16%] lg:bottom-4 lg:w-[250px]"
            >
              <motion.article
                data-reveal=""
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                aria-label={`Produto em destaque: ${card.nome}`}
                className="group relative flex flex-wrap gap-sm rounded-[22px] border-2 border-brand bg-page/95 p-sm shadow-[var(--shadow-card-blue)] backdrop-blur-sm sm:flex-col sm:flex-nowrap"
              >
                <div className="relative aspect-square w-[72px] shrink-0 overflow-hidden rounded-xl bg-sky-soft sm:w-full">
                  <Image
                    src={CARD.recorte}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 230px, 72px"
                    className="object-contain p-2xs transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-2xs">
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-brand uppercase tabular-nums">Cód. {card.codigo}</p>
                  <h2 className="font-sans text-sm leading-snug font-extrabold text-brand-deep">
                    <Link
                      href={produtoHref(card.slug)}
                      className="after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      {card.nome}
                    </Link>
                  </h2>
                  <div className="relative z-10 mt-2xs hidden sm:block">
                    <AdicionarOrcamento produto={card} compacto className="w-full" />
                  </div>
                </div>
                <div className="relative z-10 basis-full sm:hidden">
                  <AdicionarOrcamento produto={card} className="w-full" />
                </div>
              </motion.article>
            </motion.div>
          )}

          {/* Chamada no canto inferior direito (lg) */}
          <div className="absolute right-0 bottom-0 z-10 hidden flex-col items-end gap-sm text-right lg:flex">
            <p className={cn(classeSerifItalica, "max-w-[12rem] text-[1.6rem] leading-[1.1] text-brand-deep italic")}>
              Escolha o modelo, monte o seu orçamento.
            </p>
            <BotaoPdf />
          </div>
        </div>

        <div className="relative z-30 mt-sm flex flex-wrap items-center gap-sm lg:hidden">
          <a
            href="#catalogo-grade"
            className="inline-flex min-h-11 items-center gap-xs rounded-full bg-brand px-lg text-sm font-semibold text-on-brand transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Ver todos os modelos
            <span aria-hidden="true">↓</span>
          </a>
          <BotaoPdf />
        </div>
      </Container>
    </header>
  );
}

/** Cabeçalho compacto: usado quando a URL já traz filtro ou busca (resultados logo abaixo). */
export function CatalogoHeroCompacto({
  breadcrumb,
  pequeno,
  grande,
  descricao,
  pdf = true,
  children,
}: {
  breadcrumb: BreadcrumbItem[];
  pequeno: string;
  grande: string;
  descricao: string;
  pdf?: boolean;
  children?: ReactNode;
}) {
  return (
    <header data-tone="light" className="brand-page-header cat-hero-compact relative overflow-hidden print:hidden">
      <Container className="relative flex flex-col gap-xs py-md lg:py-lg">
        <Breadcrumb onColor items={breadcrumb} className="relative z-10" />
        <TituloContraste as="h1" pequeno={pequeno} grande={grande} />
        <div className="flex flex-col gap-sm lg:flex-row lg:items-center lg:justify-between lg:gap-lg">
          <p className="max-w-[760px] type-body text-brand-deep/85">{descricao}</p>
          <div className="flex flex-wrap items-center gap-sm">
            {pdf && <BotaoPdf />}
            {children}
          </div>
        </div>
      </Container>
    </header>
  );
}
