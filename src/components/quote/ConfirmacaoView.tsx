"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { MiniaturaProduto } from "@/components/quote/QuoteItemsTable";
import { Container } from "@/components/ui/Container";
import { lerReenvio, plural, useUltimoEnvio } from "@/lib/orcamento";

const semAssinatura = () => () => {};

export type ConfirmacaoViewProps = {
  imagensPorSlug: Record<string, MiniaturaProduto>;
  imagensPorCodigo: Record<string, MiniaturaProduto>;
};

/**
 * Confirmação do orçamento enviado — mesmo layout Split-Screen limpo da referência Pattern.
 */
export function ConfirmacaoView({ imagensPorSlug, imagensPorCodigo }: ConfirmacaoViewProps) {
  const envio = useUltimoEnvio();
  const reenvio = useSyncExternalStore(semAssinatura, lerReenvio, () => null);

  if (envio === undefined) {
    return <div className="brand-page min-h-[60vh]" aria-busy="true" />;
  }

  if (envio === null) {
    return (
      <section className="brand-page py-3xl">
        <Container className="flex flex-col items-center">
          <div className="brand-surface flex w-full max-w-[560px] flex-col items-start gap-md p-xl">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-sky bg-sky text-xl font-semibold text-brand">
              !
            </span>
            <h1 className="font-sans text-2xl font-extrabold text-brand-deep">
              Nenhum orçamento enviado recentemente
            </h1>
            <p className="type-body text-secondary">
              Monte sua lista no catálogo e envie pelo “Meu Orçamento” para gerar o protocolo de cotação.
            </p>
            <Link
              href="/produtos"
              className="mt-xs inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-xl py-sm type-button text-on-brand transition-colors hover:bg-brand-deep"
            >
              Ver produtos
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const totalUnidadesEnvio = envio.itens.reduce((acc, i) => acc + i.quantidade, 0);

  return (
    <section className="brand-page text-primary">
      <Container>
        <div className="grid min-h-[72vh] gap-lg py-xl lg:grid-cols-12 lg:items-start lg:py-2xl">
          {/* Coluna Esquerda: Confirmação */}
          <div className="brand-surface flex flex-col justify-between gap-2xl border-t-4 border-t-[color:var(--color-bg-accent)] p-lg lg:col-span-7 lg:p-xl">
            <div className="flex flex-col gap-lg">
              <div className="flex items-start gap-md">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-semibold text-on-brand"
                >
                  ✓
                </span>
                <div className="flex flex-col gap-1">
                  <p className="type-caption font-semibold tracking-[0.14em] uppercase text-brand">
                    Protocolo registrado
                  </p>
                  <h1 className="font-sans text-2xl font-extrabold text-brand-deep sm:text-3xl">
                    Orçamento nº <span className="brand-mark whitespace-nowrap">{envio.numero}</span> recebido
                  </h1>
                  <p className="type-body text-secondary">
                    Nossa equipe comercial responde em até 1 hora no horário de atendimento com a proposta formal.
                  </p>
                </div>
              </div>

              {reenvio && (
                <div className="rounded-md border border-sky bg-sky-soft p-md type-body-sm text-secondary print:hidden">
                  {envio.canal === "whatsapp" ? "A janela do WhatsApp não abriu?" : "Seu aplicativo de e-mail não abriu?"}{" "}
                  <a
                    href={reenvio}
                    target={envio.canal === "whatsapp" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center font-semibold text-link underline"
                  >
                    Clique aqui para enviar novamente
                    {envio.canal === "whatsapp" && <span className="sr-only"> (abre em nova aba)</span>}
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-sm pt-sm print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-md bg-brand px-xl py-sm type-button text-on-brand transition-colors hover:bg-brand-deep"
                >
                  Baixar resumo em PDF
                </button>
                <Link
                  href="/produtos"
                  className="inline-flex min-h-12 items-center justify-center rounded-md border border-sky bg-page px-xl py-sm type-body-strong text-primary transition-colors hover:border-brand hover:bg-sky"
                >
                  Voltar ao catálogo
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-lg gap-y-xs border-t border-sky pt-md type-body-sm print:hidden">
              <Link href="/privacidade" className="inline-flex min-h-11 items-center text-link hover:underline">
                Política de privacidade (LGPD)
              </Link>
              <Link href="/orgaos-publicos" className="inline-flex min-h-11 items-center text-link hover:underline">
                Compras públicas
              </Link>
              <Link href="/contato" className="inline-flex min-h-11 items-center text-link hover:underline">
                Falar com o comercial
              </Link>
            </div>
          </div>

          {/* Coluna Direita: Resumo de itens estilo Pattern */}
          <aside className="brand-surface-tint flex flex-col justify-between gap-xl p-lg lg:col-span-5 lg:p-xl">
            <div className="flex flex-col gap-md">
              <h2 className="border-b border-sky pb-sm type-body-strong text-primary">
                Resumo do pedido enviado
              </h2>
              <ul className="flex flex-col gap-md pt-xs">
                {envio.itens.map((i) => {
                  const img =
                    (i.slug ? imagensPorSlug[i.slug] : undefined) ??
                    imagensPorCodigo[i.codigo.toLowerCase()];
                  const corTexto = [
                    i.corEstrutura && `Estrutura: ${i.corEstrutura}`,
                    i.corTampo && `Tampo: ${i.corTampo}`,
                  ]
                    .filter(Boolean)
                    .join(" · ");

                  return (
                    <li
                      key={`${i.slug ?? i.codigo}-${i.corEstrutura ?? ""}-${i.corTampo ?? ""}`}
                      className="flex items-center justify-between gap-md"
                    >
                      <div className="flex min-w-0 items-center gap-md">
                        <div className="relative size-14 shrink-0 rounded-lg border border-sky bg-page p-1">
                          {img?.src ? (
                            <Image
                              src={img.src}
                              alt={img.alt || i.nome}
                              fill
                              sizes="56px"
                              className="object-contain p-1 mix-blend-multiply"
                            />
                          ) : (
                            <span className="flex size-full items-center justify-center type-caption font-semibold text-brand">
                              {i.codigo}
                            </span>
                          )}
                          <span className="absolute -top-2 -right-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand px-1.5 text-[0.75rem] leading-none font-semibold text-on-brand">
                            {i.quantidade}
                          </span>
                        </div>
                        <div className="flex min-w-0 flex-col">
                          <span className="truncate type-body-strong text-primary">{i.nome}</span>
                          <span className="type-body-sm text-secondary">
                            COD. {i.codigo}
                            {corTexto ? ` · ${corTexto}` : ""}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 type-body-strong tabular-nums text-primary">
                        {i.quantidade} un.
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-col gap-sm border-t border-sky pt-lg">
              <div className="flex items-center justify-between type-body-sm">
                <span className="text-secondary">Modelos distintos</span>
                <span className="font-semibold text-primary">
                  {plural(envio.itens.length, "item", "itens")}
                </span>
              </div>
              <div className="mt-sm flex items-baseline justify-between border-t border-sky pt-md">
                <span className="font-sans text-lg font-medium text-primary">Total enviado</span>
                <div className="flex items-baseline gap-xs">
                  <span className="type-caption font-semibold tracking-[0.12em] uppercase text-secondary">
                    UNIDADES
                  </span>
                  <span className="font-sans text-3xl font-extrabold tabular-nums text-brand-deep">
                    {totalUnidadesEnvio} un.
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
