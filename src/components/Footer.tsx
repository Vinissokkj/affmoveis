import Image from "next/image";
import Link from "next/link";
import { CAPS } from "@/components/home/EditorialTitle";
import { Container } from "@/components/ui/Container";
import { empresa, exibir, redesSociais, rodape } from "@/content/site";
import { cn } from "@/lib/cn";

const LINK =
  "underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Símbolos das redes sociais (24x24), na cor do texto. */
const ICONE_REDE = {
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </g>
  ),
  Facebook: (
    <path
      fill="currentColor"
      d="M13.5 22v-8.5h2.9l.5-3.5h-3.4V7.8c0-1 .5-1.9 2-1.9H17V2.9S15.6 2.6 14.3 2.6c-2.8 0-4.6 1.7-4.6 4.7V10H6.6v3.5h3.1V22z"
    />
  ),
};

/**
 * Footer — banda em degradê escuro com topo diagonal e lâmina amarela fina.
 * Preserva as quatro colunas (institucional, produtos, contato) e a linha legal.
 */
export function Footer() {
  return (
    <footer
      data-tone="dark"
      className="relative -mt-[var(--diag-h)] overflow-hidden text-on-brand print:hidden"
    >
      {/* Lâmina amarela fina acompanhando a diagonal */}
      <div
        aria-hidden="true"
        className="clip-diag-t absolute inset-x-0 top-0 h-[calc(var(--diag-h)+4px)] bg-accent"
      />
      <div className="brand-band clip-diag-t relative mt-[4px] pt-[var(--diag-h)]">
        <Container className="relative flex flex-col overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-4 font-display font-extrabold text-[clamp(2.5rem,9vw,4rem)] leading-[1.08] tracking-[0.06em] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_color-mix(in_srgb,white_12%,transparent)] select-none sm:top-3 sm:right-6 sm:text-[clamp(3.25rem,7vw,5rem)] lg:right-8"
          >
            AFF
          </span>
          {/* Topo editorial do rodapé */}
          <div className="relative z-10 flex flex-col justify-between gap-lg border-b border-on-brand/20 py-xl sm:flex-row sm:items-end">
            <div className="flex flex-col gap-sm">
              <span className="self-start rounded-lg border border-on-brand/15 bg-sky-soft px-md py-sm shadow-xs">
                <Image
                  src="/images/logo-aff.webp"
                  alt="AFF Móveis Escolares"
                  width={132}
                  height={67}
                  className="h-10 w-auto mix-blend-multiply"
                />
              </span>
              <div className="flex items-center gap-xs" aria-hidden="true">
                <span className="h-[2px] w-10 bg-accent" />
                <span className="h-[2px] w-6 bg-page/60" />
              </div>
            </div>
            <p className={cn("text-on-brand/85", CAPS)}>Desde {empresa.fundacao}</p>
          </div>

          {/* Colunas de navegação */}
          <div className="grid gap-xl py-2xl sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-on-brand/20">
            {rodape.map((coluna, idx) => (
              <div
                key={coluna.titulo}
                className={cn(
                  "flex flex-col gap-sm",
                  idx === 0 ? "lg:pr-xl" : idx === rodape.length - 1 ? "lg:pl-xl" : "lg:px-xl",
                )}
              >
                <h2 className={cn("text-accent", CAPS)}>{coluna.titulo}</h2>
                <ul className="flex flex-col gap-0 type-body-sm text-on-brand/85">
                  {coluna.itens.map((item) => (
                    <li key={item.label}>
                      {item.href && item.href.endsWith(".pdf") ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn("inline-flex min-h-11 items-center gap-xs text-on-brand", LINK)}
                        >
                          {item.label}
                          <span className="sr-only"> (abre em nova aba)</span>
                        </a>
                      ) : item.href ? (
                        <Link
                          href={item.href}
                          className={cn("inline-flex min-h-11 items-center gap-xs text-on-brand", LINK)}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className="inline-flex min-h-9 items-center">{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
                {idx === 0 && (
                  <div className="flex flex-col gap-sm pt-md">
                    <h3 className="font-sans text-xl font-bold text-on-brand">Conecte-se conosco</h3>
                    <ul className="flex gap-sm">
                      {redesSociais.map((rede) => (
                        <li key={rede.nome}>
                          <a
                            href={rede.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex size-12 items-center justify-center rounded-full bg-page text-brand-deep transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
                              {ICONE_REDE[rede.nome]}
                            </svg>
                            <span className="sr-only">{rede.nome} (abre em nova aba)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Linha legal */}
          <div className="flex flex-col justify-between gap-sm border-t border-on-brand/20 py-md type-caption text-on-brand/85 sm:flex-row sm:items-center">
            <p>
              © {empresa.nome} · {empresa.razaoSocial} · CNPJ {exibir(empresa.cnpj)}
            </p>
            <div className="flex flex-wrap items-center gap-x-md gap-y-0">
              <Link href="/privacidade" className={cn("inline-flex min-h-11 items-center text-on-brand", LINK)}>
                Política de privacidade (LGPD)
              </Link>
              <Link href="/qualidade" className={cn("inline-flex min-h-11 items-center text-on-brand", LINK)}>
                Padrão de qualidade
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
