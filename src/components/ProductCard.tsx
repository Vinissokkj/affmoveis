"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { AdicionarOrcamento } from "@/components/product/AdicionarOrcamento";
import { produtoHref, type Produto } from "@/content/products";
import { cn } from "@/lib/cn";

/**
 * ProductCard editorial: tile suave em degradê sky com a foto flutuando, código em pílula,
 * nome abaixo. Link esticado sobre o card (::after) e botão de orçamento acima dele,
 * sem aninhar <button> dentro de <a>. No hover: elevação, zoom e botão deslizando.
 */
export type ProductCardProps = {
  produto: Produto;
  headingLevel?: "h2" | "h3" | "h4";
  index?: number;
  className?: string;
  /** Imagem acima da dobra (LCP): carrega eager com preload. */
  prioridade?: boolean;
  sizes?: string;
};

export function ProductCard({
  produto,
  headingLevel: Heading = "h3",
  index = 0,
  className,
  prioridade = false,
  sizes = "(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw",
}: ProductCardProps) {
  const href = produtoHref(produto.slug);
  const ambientada = produto.imagem?.ambientada;

  return (
    <motion.article
      data-reveal=""
      className={cn("group relative flex flex-col gap-sm", className)}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.07 }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 24 } }}
    >
      <div className="pc-tile relative aspect-[4/3] overflow-hidden rounded-[26px] border border-sky transition-shadow duration-300 group-hover:shadow-[var(--shadow-card-blue)] sm:aspect-[5/4]">
        <span className="absolute top-sm left-sm z-10 rounded-full border border-sky bg-page/90 px-sm py-2xs text-xs font-semibold tracking-[0.06em] text-brand uppercase tabular-nums">
          Cód. {produto.codigo}
        </span>
        <span
          aria-hidden="true"
          className="absolute top-md right-md z-10 h-[3px] w-6 rounded-full bg-accent transition-all duration-300 group-hover:w-10"
        />
        {produto.imagem ? (
          <Image
            src={produto.imagem.src}
            alt={produto.imagem.alt}
            fill
            sizes={sizes}
            preload={prioridade}
            draggable={false}
            className={cn(
              "transition-transform duration-700 ease-out group-hover:scale-[1.07]",
              ambientada ? "object-cover" : "product-float-shadow mix-blend-multiply object-contain p-lg pt-xl",
            )}
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold tracking-[0.06em] text-secondary uppercase">
            Foto em preparo
          </span>
        )}
        <div className="absolute inset-x-sm bottom-sm z-20 flex justify-center transition-all duration-300 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
          <AdicionarOrcamento produto={produto} />
        </div>
      </div>

      <div className="flex items-start justify-between gap-sm px-xs">
        <Heading className="font-sans text-lg leading-snug font-extrabold tracking-[-0.01em] text-brand-deep">
          <Link
            href={href}
            className="transition-colors after:absolute after:inset-0 after:z-[5] after:rounded-[26px] group-hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            {produto.nome}
          </Link>
        </Heading>
      </div>
    </motion.article>
  );
}
