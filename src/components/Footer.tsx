import Image from "next/image";
import Link from "next/link";
import { CAPS } from "@/components/home/EditorialTitle";
import { Container } from "@/components/ui/Container";
import { empresa, exibir, rodape } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Footer — Sistema arquitetônico claro em branco puro e azul com grade tracejada (estilo QED).
 * Preserva as quatro colunas (institucional, produtos, órgãos públicos, contato) e a linha legal.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-dashed border-cream bg-page text-primary print:hidden">
      <Container className="relative overflow-hidden flex flex-col lg:border-x lg:border-dashed lg:border-cream">
        <span
          aria-hidden="true"
          className="hm-outline pointer-events-none absolute top-2 right-4 font-editorial text-[clamp(2.5rem,9vw,4rem)] leading-[1.08] tracking-[0.06em] whitespace-nowrap select-none sm:top-3 sm:right-6 sm:text-[clamp(3.25rem,7vw,5rem)] lg:right-8"
        >
          AFF
        </span>
        {/* Topo editorial do rodapé */}
        <div className="relative z-10 flex flex-col justify-between gap-lg border-b border-dashed border-cream py-xl sm:flex-row sm:items-end">
          <div className="flex flex-col gap-sm">
            <Image
              src="/images/logo-aff.webp"
              alt="AFF Móveis Escolares"
              width={132}
              height={67}
              className="h-11 w-auto self-start"
            />
            <div className="flex items-center gap-xs" aria-hidden="true">
              <span className="h-[2px] w-10 bg-brand" />
              <span className="h-[2px] w-6 bg-error" />
            </div>
          </div>
          <p className={cn("text-secondary", CAPS)}>
            Desde {empresa.fundacao} · {empresa.cidade} — {empresa.uf}
          </p>
        </div>

        {/* Colunas de navegação separadas por grade tracejada */}
        <div className="grid gap-xl py-2xl sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
          {rodape.map((coluna, idx) => (
            <div
              key={coluna.titulo}
              className={cn(
                "flex flex-col gap-sm",
                idx === 0 ? "lg:pr-xl" : idx === rodape.length - 1 ? "lg:pl-xl" : "lg:px-xl",
              )}
            >
              <h2 className={cn("text-brand", CAPS)}>{coluna.titulo}</h2>
              <ul className="flex flex-col gap-xs type-body-sm text-secondary">
                {coluna.itens.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-xs text-primary/90 underline-offset-4 transition-colors hover:text-link hover:underline"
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
        <div className="flex flex-col justify-between gap-sm border-t border-dashed border-cream py-lg type-caption text-secondary sm:flex-row sm:items-center">
          <p>
            © {empresa.nome} · {empresa.razaoSocial} · CNPJ {exibir(empresa.cnpj)}
          </p>
          <div className="flex flex-wrap items-center gap-md">
            <Link
              href="/privacidade"
              className="text-primary underline-offset-4 transition-colors hover:text-link hover:underline"
            >
              Política de privacidade (LGPD)
            </Link>
            <Link
              href="/orgaos-publicos"
              className="text-primary underline-offset-4 transition-colors hover:text-link hover:underline"
            >
              Órgãos públicos
            </Link>
            <Link
              href="/qualidade"
              className="text-primary underline-offset-4 transition-colors hover:text-link hover:underline"
            >
              Padrão de qualidade
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
