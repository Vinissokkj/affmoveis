import Image from "next/image";
import Link from "next/link";
import { CAPS } from "@/components/home/EditorialTitle";
import { Container } from "@/components/ui/Container";
import { empresa, exibir, rodape } from "@/content/site";
import { cn } from "@/lib/cn";

const LINK =
  "underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Footer — banda em degradê escuro com topo diagonal e lâmina amarela fina.
 * Preserva as quatro colunas (institucional, produtos, órgãos públicos, contato) e a linha legal.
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
              <span className="self-start rounded-md bg-page px-sm py-xs">
                <Image
                  src="/images/logo-aff.webp"
                  alt="AFF Móveis Escolares"
                  width={132}
                  height={67}
                  className="h-11 w-auto"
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
          <div className="grid gap-xl py-2xl sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/20">
            {rodape.map((coluna, idx) => (
              <div
                key={coluna.titulo}
                className={cn(
                  "flex flex-col gap-sm",
                  idx === 0 ? "lg:pr-xl" : idx === rodape.length - 1 ? "lg:pl-xl" : "lg:px-xl",
                )}
              >
                <h2 className={cn("text-accent", CAPS)}>{coluna.titulo}</h2>
                <ul className="flex flex-col gap-xs type-body-sm text-on-brand/85">
                  {coluna.itens.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <Link
                          href={item.href}
                          className={cn("inline-flex items-center gap-xs text-on-brand", LINK)}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Linha legal */}
          <div className="flex flex-col justify-between gap-sm border-t border-on-brand/20 py-lg type-caption text-on-brand/85 sm:flex-row sm:items-center">
            <p>
              © {empresa.nome} · {empresa.razaoSocial} · CNPJ {exibir(empresa.cnpj)}
            </p>
            <div className="flex flex-wrap items-center gap-md">
              <Link href="/privacidade" className={cn("text-on-brand", LINK)}>
                Política de privacidade (LGPD)
              </Link>
              <Link href="/orgaos-publicos" className={cn("text-on-brand", LINK)}>
                Órgãos públicos
              </Link>
              <Link href="/qualidade" className={cn("text-on-brand", LINK)}>
                Padrão de qualidade
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
