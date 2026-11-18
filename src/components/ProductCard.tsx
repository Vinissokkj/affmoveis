import type { CSSProperties } from "react";
import Link from "next/link";
import { CAPS, LINK_TRACO, Traco } from "@/components/home/EditorialTitle";
import { AddToQuoteButton } from "@/components/quote/AddToQuoteButton";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { coresEstrutura, coresTampo, produtoHref, type Produto } from "@/content/products";
import { cn } from "@/lib/cn";

/**
 * ProductCard editorial alinhado às vitrines da Home:
 * palco integrado com mix-blend-multiply, código tabelar, tipografia Cormorant Garamond,
 * revelação no scroll, hover com elevação sutil e link com traço expansível.
 */
export type ProductCardProps = {
  produto: Produto;
  headingLevel?: "h2" | "h3" | "h4";
  index?: number;
  className?: string;
  /** Imagem acima da dobra (LCP): carrega eager com fetchPriority alto. */
  prioridade?: boolean;
};

export function ProductCard({
  produto,
  headingLevel: Heading = "h3",
  index = 0,
  className,
  prioridade = false,
}: ProductCardProps) {
  const estrutura = coresEstrutura.find((c) => c.slug === produto.coresEstrutura[0]);
  const tampo = coresTampo.find((c) => c.slug === produto.coresTampo[0]);
  const delayStyle = { "--d": `${Math.min(index % 6, 5) * 60}ms` } as CSSProperties;

  return (
    <article
      data-reveal="up"
      style={delayStyle}
      className={cn(
        "group flex flex-col overflow-hidden rounded-md border border-default bg-page transition-[transform,border-color,box-shadow] duration-500 motion-safe:hover:-translate-y-1 hover:border-brand hover:shadow-card-hover",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-sm border-b border-default bg-page px-md py-xs">
        <p className={cn("text-secondary tabular-nums", CAPS)}>COD. {produto.codigo}</p>
        <span aria-hidden="true" className="h-[2px] w-5 bg-link transition-all duration-500 group-hover:w-8 group-hover:bg-error" />
      </div>

      <ImagePlaceholder
        label="Foto em preparo"
        src={produto.imagem?.src}
        alt={produto.imagem?.alt ?? `${produto.codigo} — ${produto.nome}`}
        fit={produto.imagem?.ambientada ? "cover" : "contain"}
        priority={prioridade}
        sizes="(min-width: 1280px) 300px, (min-width: 768px) 50vw, 100vw"
        className="h-[230px] w-full border-b border-default"
      />

      <div className="flex flex-1 flex-col gap-xs p-lg">
        <Heading className="font-editorial text-2xl leading-snug font-semibold tracking-[0.02em] text-primary">
          {produto.nome}
        </Heading>
        <p className="type-body-sm text-secondary">{produto.resumo}</p>

        <div className="mt-auto flex flex-col gap-xs pt-sm">
          <AddToQuoteButton
            item={{
              slug: produto.slug,
              codigo: produto.codigo,
              nome: produto.nome,
              corEstrutura: estrutura?.nome,
              corTampo: tampo?.nome,
              quantidade: 1,
            }}
          />
          <Link
            href={produtoHref(produto.slug)}
            className={cn(LINK_TRACO, "justify-center text-primary hover:text-link")}
          >
            <span>
              Ver ficha técnica
              <span className="sr-only"> — {produto.nome}</span>
            </span>
            <Traco />
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
