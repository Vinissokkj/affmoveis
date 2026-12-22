"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { AssistenteOrcamento, type CoresProduto } from "@/components/assistente/AssistenteOrcamento";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { QuoteItemsTable, type MiniaturaProduto } from "@/components/quote/QuoteItemsTable";
import { Container } from "@/components/ui/Container";
import { orcamento, plural, totalUnidades, useItensOrcamento } from "@/lib/orcamento";

export type SugestaoOrcamento = {
  slug: string;
  codigo: string;
  nome: string;
  corEstrutura?: string;
  corTampo?: string;
  imagem?: MiniaturaProduto;
};

export type OrcamentoViewProps = {
  sugestoes: SugestaoOrcamento[];
  imagensPorSlug: Record<string, MiniaturaProduto>;
  coresPorSlug: Record<string, CoresProduto>;
};

/**
 * Página "Meu Orçamento" redesenhada fielmente no padrão visual da imagem de referência ("Pattern"):
 * - Layout split-screen em 2 colunas dividido por linha vertical contínua (1px solid)
 * - Coluna Esquerda: cabeçalho com ícone circular, instruções claras, formulário integrado (ou sugestões rápidas se vazio) e links institucionais no rodapé
 * - Coluna Direita: lista de itens com miniaturas arredondadas, badge numérico circular no canto superior direito (-top-2 -right-2) e bloco de fechamento estilo Subtotal / Total
 */
const semAssinatura = () => () => {};

export function OrcamentoView({ sugestoes, imagensPorSlug, coresPorSlug }: OrcamentoViewProps) {
  const itens = useItensOrcamento();
  const hidratado = useSyncExternalStore(semAssinatura, () => true, () => false);

  if (!hidratado) return <div className="brand-page min-h-[70vh]" aria-busy="true" />;

  const vazio = itens.length === 0;
  const qtdModelos = itens.length;
  const qtdUnidades = totalUnidades(itens);

  const adicionarSugestao = (s: SugestaoOrcamento) => {
    orcamento.adicionar({
      slug: s.slug,
      codigo: s.codigo,
      nome: s.nome,
      corEstrutura: s.corEstrutura,
      corTampo: s.corTampo,
      quantidade: 20,
    });
  };

  return (
    <section className="brand-page text-primary">
      <Container>
        {/* grid-cols-1 + min-w-0: sem isso a coluna cresce até o conteúdo mais largo e a página corta no celular */}
        <div className="grid min-h-[calc(100vh-73px)] grid-cols-1 gap-lg py-xl lg:grid-cols-12 lg:items-start lg:py-2xl">
          {/* ==================== COLUNA ESQUERDA ==================== */}
          <div className="brand-surface flex min-w-0 flex-col justify-between gap-2xl p-lg lg:col-span-7 lg:p-xl">
            <div className="flex flex-col gap-xl">
              {/* Bloco de status no estilo exato da imagem de referência (ícone circular + título + subtítulo) */}
              <div className="flex items-start gap-md">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-sky bg-sky text-xl font-semibold text-brand"
                >
                  {vazio ? "!" : "✓"}
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <h1 className="font-sans text-2xl font-extrabold tracking-[-0.01em] text-brand-deep sm:text-[1.75rem]">
                    {vazio ? "Sua lista de orçamento está vazia" : "Solicitação de orçamento"}
                  </h1>
                  <p className="type-body text-secondary">
                    {vazio
                      ? "Nenhum modelo foi selecionado ainda. Adicione itens do catálogo para solicitar a proposta formal da fábrica."
                      : `Sua cotação reúne ${plural(qtdModelos, "modelo selecionado", "modelos selecionados")}. Preencha os dados abaixo para enviar.`}
                  </p>
                </div>
              </div>

              <AssistenteOrcamento coresPorSlug={coresPorSlug} imagensPorSlug={imagensPorSlug} />

              {vazio ? (
                /* Estado sem itens: segue o exato desenho da tabela Description | Quantity da imagem Pattern */
                <div className="flex flex-col gap-lg">
                  <div className="border-t border-sky pt-md">
                    <div className="flex items-center justify-between gap-md border-b border-sky pb-sm type-body-sm font-semibold text-primary">
                      <span>Descrição — Modelos mais cotados</span>
                      <span className="hidden sm:inline">Ação rápida</span>
                    </div>

                    <ul className="divide-y divide-sky">
                      {sugestoes.map((p) => (
                        <li
                          key={p.slug}
                          className="flex flex-col gap-sm py-md sm:flex-row sm:items-center sm:justify-between sm:gap-md"
                        >
                          <div className="flex min-w-0 items-center gap-md">
                            <div className="relative size-16 shrink-0 rounded-lg border border-sky bg-page p-1.5">
                              {p.imagem?.src && (
                                <Image
                                  src={p.imagem.src}
                                  alt={p.imagem.alt}
                                  fill
                                  sizes="64px"
                                  className="object-contain p-1 mix-blend-multiply"
                                />
                              )}
                              <span
                                aria-hidden="true"
                                className="absolute -top-2 -right-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand px-1.5 text-[0.75rem] leading-none font-semibold text-on-brand"
                              >
                                20
                              </span>
                            </div>
                            <div className="flex min-w-0 flex-col gap-0.5">
                              <Link
                                href={`/produtos/${p.slug}`}
                                className="line-clamp-2 type-body-strong text-primary sm:truncate hover:text-link hover:underline"
                              >
                                {p.nome}
                              </Link>
                              <span className="type-body-sm text-secondary">
                                COD. {p.codigo} · Lote sugerido: 20 un.
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => adicionarSugestao(p)}
                            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-xs self-start rounded-md border border-sky bg-page px-md py-xs type-body-sm font-semibold text-link transition-colors hover:border-brand hover:bg-sky sm:self-auto"
                          >
                            <span>+ Incluir 20 un.</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-end">
                    <Link
                      href="/produtos"
                      className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-xl py-sm type-button text-on-brand transition-colors hover:bg-brand-deep"
                    >
                      Explorar catálogo
                    </Link>
                  </div>
                </div>
              ) : (
                <QuoteForm itens={itens} />
              )}
            </div>

            {/* Links institucionais discretos na base da coluna esquerda (como na imagem Pattern) */}
            <div className="flex flex-wrap items-center gap-x-lg gap-y-xs border-t border-sky pt-md type-body-sm print:hidden">
              <Link href="/privacidade" className="inline-flex min-h-11 items-center text-link transition-colors hover:text-primary hover:underline">
                Política de privacidade (LGPD)
              </Link>
              <Link href="/qualidade" className="inline-flex min-h-11 items-center text-link transition-colors hover:text-primary hover:underline">
                Normas e garantia
              </Link>
            </div>
          </div>

          {/* ==================== COLUNA DIREITA ==================== */}
          <aside
            aria-label="Resumo dos itens do orçamento"
            className="brand-surface-tint flex min-w-0 flex-col justify-between gap-xl p-lg lg:col-span-5 lg:p-xl"
          >
            {/* Cabeçalho exclusivo para impressão */}
            <div className="hidden print:block">
              <p className="type-h3">AFFMOVEIS — Lista para orçamento</p>
              <p className="type-body-sm">Gerada em {new Date().toLocaleDateString("pt-BR")}</p>
            </div>

            <div className="flex flex-col gap-md">
              <div className="flex flex-wrap items-center justify-between gap-xs border-b border-sky pb-sm print:hidden">
                <h2 className="type-body-strong text-primary">Itens da cotação</h2>
                <Link
                  href="/produtos"
                  className="inline-flex min-h-11 shrink-0 items-center type-body-sm font-medium text-link transition-colors hover:text-primary hover:underline"
                >
                  + Adicionar mais itens
                </Link>
              </div>

              {vazio ? (
                <div className="flex flex-col gap-sm rounded-lg border border-dashed border-sky bg-page p-lg">
                  <p className="type-body-sm text-secondary">
                    Os produtos que você adicionar no catálogo aparecerão listados aqui com miniatura, código, cores escolhidas e quantidade total.
                  </p>
                </div>
              ) : (
                <QuoteItemsTable itens={itens} imagensPorSlug={imagensPorSlug} />
              )}
            </div>

            {/* Bloco inferior Subtotal / Frete / Total idêntico à referência Pattern */}
            <div className="flex flex-col gap-sm border-t border-sky pt-lg">
              <div className="flex items-center justify-between type-body-sm">
                <span className="text-secondary">Modelos distintos</span>
                <span className="font-semibold tabular-nums text-primary">
                  {plural(qtdModelos, "item", "itens")}
                </span>
              </div>
              <div className="flex items-center justify-between type-body-sm">
                <span className="text-secondary">Frete e prazo fabril</span>
                <span className="text-secondary">Calculado na proposta formal</span>
              </div>
              <div className="mt-sm flex items-baseline justify-between border-t border-sky pt-md">
                <span className="font-sans text-lg font-medium text-primary">Total solicitado</span>
                <div className="flex items-baseline gap-xs">
                  <span className="type-caption font-semibold tracking-[0.12em] uppercase text-secondary">
                    UNIDADES
                  </span>
                  <span className="font-sans text-3xl font-extrabold tracking-[-0.02em] tabular-nums text-brand-deep">
                    {qtdUnidades} un.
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
