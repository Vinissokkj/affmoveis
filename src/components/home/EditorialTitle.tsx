import { contarPartes, SplitText } from "@/components/home/SplitText";
import { tituloCompleto, type TituloEditorial } from "@/content/home";
import { cn } from "@/lib/cn";

/** Produto resumido para as vitrines da Home (dados vêm de src/content/products.ts). */
export type VitrineItem = {
  slug: string;
  codigo: string;
  nome: string;
  resumo: string;
  src: string;
  alt: string;
};

/** Classe dos rótulos pequenos em maiúsculas (eyebrows, botões, legendas). */
export const CAPS = "text-[0.6875rem] font-semibold uppercase tracking-[0.22em]";

/**
 * Título de seção em três partes (antes + trecho em destaque + depois), em type-display (frase normal),
 * com o destaque sobre marcador amarelo (.brand-mark) e as palavras
 * subindo em cascata quando o título entra na tela. O texto inteiro fica em um
 * <span className="sr-only"> para leitores de tela.
 */
export function EditorialTitle({
  as: Tag = "h2",
  id,
  titulo,
  className,
  italicClassName,
  onBrand = false,
}: {
  as?: "h2" | "h3" | "p";
  id?: string;
  titulo: TituloEditorial;
  className?: string;
  italicClassName?: string;
  /** Sobre fundo azul escuro: texto branco; o destaque amarelo vira texto marinho. */
  onBrand?: boolean;
}) {
  const n1 = contarPartes(titulo.antes);
  const n2 = contarPartes(titulo.italico);
  return (
    <Tag id={id} data-reveal="split" className={cn("type-display", onBrand ? "text-on-brand" : "text-brand-deep", className)}>
      <span className="sr-only">{tituloCompleto(titulo)}</span>
      <SplitText texto={titulo.antes} />{" "}
      <SplitText
        texto={titulo.italico}
        inicio={n1}
        className={cn("brand-mark", onBrand && "text-brand-deep", italicClassName)}
      />{" "}
      <SplitText texto={titulo.depois} inicio={n1 + n2} />
    </Tag>
  );
}

/** Rótulo de cena: "03 — Diferenciais técnicos" + traço azul que se desenha. */
export function Eyebrow({
  numero,
  children,
  className,
  onBrand = false,
}: {
  numero?: string;
  children: string;
  className?: string;
  onBrand?: boolean;
}) {
  return (
    <p
      data-reveal="fade"
      className={cn(
        "flex items-center gap-md",
        CAPS,
        onBrand ? "text-on-brand/90" : "text-brand-deep",
        className,
      )}
    >
      {numero && <span className="tabular-nums">{numero}</span>}
      <span
        data-reveal="line"
        aria-hidden="true"
        className="block h-1 w-8 bg-accent"
      />
      <span>{children}</span>
    </p>
  );
}

/** Link de texto com traço que se estende no hover. */
export const LINK_TRACO =
  "group inline-flex min-h-11 items-center gap-sm " + CAPS + " transition-colors";

export function Traco({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-16 group-focus-visible:w-16",
        className,
      )}
    />
  );
}
