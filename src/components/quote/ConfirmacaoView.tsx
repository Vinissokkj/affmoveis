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
    return <div className="min-h-[60vh] bg-page" aria-busy="true" />;
  }

  if (envio === null) {
    return (
      <section className="border-b border-dashed border-cream bg-page py-3xl">
        <Container className="flex flex-col items-center lg:border-x lg:border-dashed lg:border-cream">
          <div className="flex w-full max-w-[560px] flex-col items-start gap-md rounded-lg border border-default bg-page p-xl">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-default text-xl font-semibold text-brand">
              !
            </span>
            <h1 className="font-sans text-2xl font-semibold text-primary">
              Nenhum orçamento enviado recentemente
            </h1>
            <p className="type-body text-secondary">
              Monte sua lista no catálogo e envie pelo “Meu Orçamento” para gerar o protocolo de cotação.
            </p>
            <Link
              href="/produtos"
              className="mt-xs inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-xl py-sm type-button text-on-brand transition-colors hover:bg-action-hover"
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
    <section className="border-b border-dashed border-cream bg-page text-primary">
      <Container className="lg:border-x lg:border-dashed lg:border-cream">
        <div className="grid min-h-[72vh] lg:grid-cols-12 lg:divide-x lg:divide-default">
          {/* Coluna Esquerda: Confirmação */}
          <div className="flex flex-col justify-between gap-2xl py-xl lg:col-span-7 lg:py-2xl lg:pr-2xl">
            <div className="flex flex-col gap-lg">
              <div className="flex items-start gap-md">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-semibold text-on-brand"
                >
                  ✓
                </span>
                <div className="flex flex-col gap-1">
                  <p className="type-caption font-semibold tracking-[0.14em] uppercase text-link">
                    Protocolo registrado
                  </p>
                  <h1 className="font-sans text-2xl font-semibold text-primary sm:text-3xl">
                    Orçamento nº <span className="whitespace-nowrap">{envio.numero}</span> recebido
                  </h1>
                  <p className="type-body text-secondary">
                    Nossa equipe comercial responde em até 1 hora no horário de atendimento com a proposta formal.
                  </p>
                </div>
              </div>

              {reenvio && (
                <div className="rounded-md border border-default bg-subtle p-md type-body-sm text-secondary print:hidden">
                  {envio.canal === "whatsapp" ? "A janela do WhatsApp não abriu?" : "Seu aplicativo de e-mail não abriu?"}{" "}
                  <a
                    href={reenvio}
                    target={envio.canal === "whatsapp" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="font-semibold text-link underline"
                  >
                    Clique aqui para enviar novamente
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-sm pt-sm print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-xl py-sm type-button text-on-brand transition-colors hover:bg-action-hover"
                >
                  Baixar resumo em PDF
                </button>
                <Link
                  href="/produtos"
                  className="inline-flex min-h-12 items-center justify-center rounded-md border border-default bg-page px-xl py-sm type-body-strong text-primary transition-colors hover:border-brand hover:bg-subtle"
                >
                  Voltar ao catálogo
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-lg gap-y-xs border-t border-default pt-md type-body-sm print:hidden">
              <Link href="/privacidade" className="text-link hover:underline">
                Política de privacidade (LGPD)
              </Link>
              <Link href="/orgaos-publicos" className="text-link hover:underline">
                Compras públicas e atas
              </Link>
              <Link href="/contato" className="text-link hover:underline">
                Falar com o comercial
              </Link>
            </div>
          </div>

          {/* Coluna Direita: Resumo de itens estilo Pattern */}
          <aside className="flex flex-col justify-between gap-xl border-t border-default py-xl lg:col-span-5 lg:border-t-0 lg:py-2xl lg:pl-2xl">
            <div className="flex flex-col gap-md">
              <h2 className="border-b border-default pb-sm type-body-strong text-primary">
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
                        <div className="relative size-14 shrink-0 rounded-lg border border-default bg-subtle p-1">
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

            <div className="flex flex-col gap-sm border-t border-default pt-lg">
              <div className="flex items-center justify-between type-body-sm">
                <span className="text-secondary">Modelos distintos</span>
                <span className="font-semibold text-primary">
                  {plural(envio.itens.length, "item", "itens")}
                </span>
              </div>
              <div className="mt-sm flex items-baseline justify-between border-t border-default pt-md">
                <span className="font-sans text-lg font-medium text-primary">Total enviado</span>
                <div className="flex items-baseline gap-xs">
                  <span className="type-caption font-semibold tracking-[0.12em] uppercase text-secondary">
                    UNIDADES
                  </span>
                  <span className="font-sans text-3xl font-bold tabular-nums text-primary">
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
