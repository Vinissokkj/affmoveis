import Link from "next/link";
import { AddToQuoteButton } from "@/components/quote/AddToQuoteButton";
import { TiltCard } from "@/components/motion/TiltCard";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { coresEstrutura, coresTampo, produtoHref, type Produto } from "@/content/products";
import { cn } from "@/lib/cn";

/**
 * ProductCard editorial alinhado às vitrines da Home:
 * palco claro com mix-blend-multiply, código tabelar, título em Inter,
 * imagem e título clicáveis e CTA de orçamento separado.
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
  const href = produtoHref(produto.slug);

  return (
    <TiltCard
      index={index}
      className={cn(
        "brand-card-bar group flex flex-col overflow-hidden rounded-md border border-sky bg-page shadow-card-hover transition-[border-color,box-shadow] duration-300 hover:border-brand hover:shadow-[var(--shadow-card-blue)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-sm border-b border-sky bg-page px-md py-xs pt-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] tabular-nums text-brand">
          {produto.codigo}
        </p>
        <span aria-hidden="true" className="h-[2px] w-5 bg-accent transition-all duration-300 group-hover:w-8" />
      </div>

      <Link
        href={href}
        className="group/link flex flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--color-border-focus)]"
      >
        <ImagePlaceholder
          label="Foto em preparo"
          src={produto.imagem?.src}
          alt={produto.imagem?.alt ?? `${produto.codigo} — ${produto.nome}`}
          fit={produto.imagem?.ambientada ? "cover" : "contain"}
          priority={prioridade}
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 50vw, 100vw"
          className="h-[230px] w-full border-b border-sky"
        />
        <div className="px-lg pt-lg">
          <Heading className="font-sans text-xl leading-snug font-extrabold tracking-[-0.01em] text-brand-deep transition-colors group-hover/link:text-brand">
            {produto.nome}
          </Heading>
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-xs px-lg pt-xs pb-lg">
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
            href={href}
            className="inline-flex min-h-11 items-center justify-center rounded-md px-sm text-sm font-semibold text-link transition-colors hover:bg-sky hover:text-primary"
          >
            Ver ficha técnica
            <span className="sr-only"> — {produto.nome}</span>
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}
