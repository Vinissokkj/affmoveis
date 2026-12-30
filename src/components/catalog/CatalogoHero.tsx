"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "@/components/Breadcrumb";
import { classeCondensada, classeSerifItalica, TituloContraste } from "@/components/catalog/TituloContraste";
import { Container } from "@/components/ui/Container";
import { getProduto, linhas, produtoHref, produtos } from "@/content/products";
import { empresa } from "@/content/site";
import { cn } from "@/lib/cn";

/* Recortes com transparência (versões limpas, sem halo): cada slug do catálogo aponta para o seu recorte. */
const MINI_A = {
  slug: "aff-18-cadeira-universitaria-com-prancheta-em-resina",
  recorte: "/images/home/hero-cat-aff18.webp",
  proporcao: "522 / 640",
};
const MINI_B = { slug: "aff-08-conjunto-cirandinha", recorte: "/images/home/hero-cat-aff08.webp", proporcao: "640 / 550" };

const MICRO = "text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-deep/80";

export function BotaoPdf({ className }: { className?: string }) {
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

/** Peça flutuante de outro produto (recorte direto sobre o degradê, leva à ficha). */
function Mini({
  item,
  className,
  y,
  delay,
  parar,
  sizes,
}: {
  item: { slug: string; recorte: string; proporcao: string };
  className: string;
  y: MotionValue<number>;
  delay: number;
  parar: boolean;
  sizes: string;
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
          className="group relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
        >
          {/* Sombra de contato no chão */}
          <span
            aria-hidden="true"
            className="absolute -bottom-3 left-[10%] h-3 w-4/5 rounded-[50%] bg-brand-deep/30 blur-[7px]"
          />
          <span className="relative block" style={{ aspectRatio: item.proporcao }}>
            <Image
              src={item.recorte}
              alt=""
              fill
              sizes={sizes}
              className="object-contain drop-shadow-[0_8px_8px_rgb(11_42_74/0.2)] transition-transform duration-500 group-hover:scale-105"
            />
          </span>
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
  const yMiniA = useTransform(scrollYProgress, [0, 1], [-30, 70]);
  const yMiniB = useTransform(scrollYProgress, [0, 1], [50, -60]);
  const yPalavra = useTransform(scrollYProgress, [0, 1], [-30, 40]);
  const zero = useTransform(scrollYProgress, () => 0);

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
            sizes="(min-width: 1024px) 150px, 110px"
            className="bottom-6 left-1 w-[104px] sm:bottom-auto sm:top-[56%] sm:left-[3%] sm:w-[124px] lg:left-[9%] lg:w-[130px] xl:left-[11%] xl:w-[140px]"
          />
          <Mini
            item={MINI_A}
            y={reduzir ? zero : yMiniA}
            delay={0.8}
            parar={reduzir}
            sizes="(min-width: 1280px) 250px, (min-width: 1024px) 180px, (min-width: 640px) 170px, 100px"
            className="right-1 bottom-6 w-[92px] sm:right-[2%] sm:bottom-auto sm:top-[12%] sm:w-[170px] lg:top-[16%] lg:right-[1%] lg:w-[180px] xl:right-[2%] xl:w-[250px]"
          />

          {/* Chamada no canto inferior direito (lg) */}
          <div className="absolute right-0 bottom-0 z-10 hidden flex-col items-end gap-sm text-right lg:flex">
            <p className={cn(classeSerifItalica, "max-w-[12rem] text-[1.6rem] leading-[1.1] text-brand-deep italic")}>
              Escolha o modelo e peça o seu orçamento.
            </p>
            <div className="flex flex-wrap items-center justify-end gap-sm">
              <a
                href="#catalogo-grade"
                className="inline-flex min-h-11 items-center gap-xs rounded-full bg-action px-lg text-sm font-semibold text-on-action transition-colors hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Ver todos os modelos
                <span aria-hidden="true">↓</span>
              </a>
              <BotaoPdf />
            </div>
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
