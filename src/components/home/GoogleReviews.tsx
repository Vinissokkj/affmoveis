import { CAPS, Eyebrow } from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
import { Container } from "@/components/ui/Container";
import { avaliacoesGoogle } from "@/content/home";
import { cn } from "@/lib/cn";

function Estrelas({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex gap-0.5 text-[#F5B400]", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="size-4">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

const iniciais = (nome: string) =>
  nome
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

function ListaAvaliacoes({ copia = false }: { copia?: boolean }) {
  return (
    <ul
      aria-hidden={copia || undefined}
      className={cn("flex shrink-0 gap-md pr-md", copia && "hm-marquee-copia")}
    >
      {/* Itens repetidos 2x: cada cópia fica mais larga que telas grandes, sem buraco no fim do loop. */}
      {[...avaliacoesGoogle.itens, ...avaliacoesGoogle.itens].map((a, i) => (
        <li
          key={`${a.autor}-${i}`}
          aria-hidden={(!copia && i >= avaliacoesGoogle.itens.length) || undefined}
          className="flex w-[300px] shrink-0 flex-col gap-md rounded-lg border border-default bg-page p-lg shadow-card-hover sm:w-[360px]"
        >
          <Estrelas />
          <blockquote className="flex-1 font-sans text-lg leading-snug font-semibold text-primary">
            “{a.texto}”
          </blockquote>
          <div className="flex items-center gap-sm border-t border-dashed border-cream pt-sm">
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-info text-xs font-semibold text-link"
            >
              {iniciais(a.autor)}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate type-body-sm font-semibold text-primary">{a.autor}</span>
              <span className="type-caption text-secondary">Avaliação no Google</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Faixa de avaliações do Google em carrossel contínuo (CSS puro, sem JavaScript).
 * Pausa ao passar o mouse ou focar; com "reduzir movimento" vira uma faixa com rolagem lateral.
 */
export function GoogleReviews() {
  const { eyebrow, titulo, nota, total } = avaliacoesGoogle;

  return (
    <section
      id="avaliacoes"
      /* Sem data-tone: a régua lateral da Home conta as seções numeradas (01–08) por esse atributo. */
      aria-labelledby="avaliacoes-titulo"
      className="relative overflow-hidden border-b border-dashed border-cream bg-subtle text-primary"
    >
      <Container className="flex flex-col gap-lg pt-2xl pb-lg md:flex-row md:items-end md:justify-between lg:border-x lg:border-dashed lg:border-cream lg:pt-3xl">
        <div className="flex flex-col gap-sm">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id="avaliacoes-titulo"
            data-reveal="split"
            className="font-editorial text-[clamp(1.6rem,4.5vw,2.75rem)] leading-[1.15] font-normal uppercase tracking-[0.06em] text-primary sm:tracking-[0.12em]"
          >
            <span className="sr-only">{titulo}</span>
            <SplitText texto={titulo} />
          </h2>
        </div>
        <p data-reveal="up" className="flex items-center gap-sm">
          <span className="font-sans text-4xl font-bold tracking-[-0.02em] tabular-nums text-primary">{nota}</span>
          <span className="flex flex-col gap-0.5">
            <Estrelas />
            <span className={cn("text-secondary", CAPS)}>
              {total} avaliações no Google
            </span>
          </span>
          <span className="sr-only">: nota {nota} de 5</span>
        </p>
      </Container>

      <div
        className="hm-marquee pb-2xl lg:pb-3xl"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        {/* Sem padding horizontal na trilha: -50% precisa ser exatamente a largura de uma cópia. */}
        <div className="hm-marquee-track py-sm">
          <ListaAvaliacoes />
          <ListaAvaliacoes copia />
        </div>
      </div>
    </section>
  );
}
