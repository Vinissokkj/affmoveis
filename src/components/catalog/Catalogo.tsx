"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { FinalCta } from "@/components/FinalCta";
import { Eyebrow } from "@/components/home/EditorialTitle";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Container } from "@/components/ui/Container";
import { FilterChip } from "@/components/ui/FilterChip";
import { catalogoGeral, getLinha, linhas, produtos } from "@/content/products";
import {
  contarFiltros,
  escreverFiltros,
  filtrarProdutos,
  filtrosVazios,
  gruposFiltro,
  lerFiltros,
  nomeOpcao,
  ordens,
  type Filtros,
  type GrupoFiltro,
  type Ordem,
} from "@/lib/catalogo";
import { EVENTO_IR_AMBIENTE } from "@/lib/eventos";
import { empresa } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Catálogo — Figma "Catálogo — Desktop 1440" (nó 5:6).
 * O estado dos filtros vive na URL (?faixa=…&q=…), então a busca pode ser compartilhada.
 */

function normalizarBusca(texto: string) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Lê os filtros da URL. Deve ficar dentro de <Suspense> (ver page.tsx). */
export function Catalogo() {
  const searchParams = useSearchParams();
  const filtros = useMemo(() => lerFiltros(searchParams), [searchParams]);
  const busca = searchParams.get("q") ?? "";
  return <CatalogoView filtros={filtros} busca={busca} />;
}

/** Versão sem filtros, usada no HTML inicial (pré-renderizado). */
export function CatalogoInicial() {
  return <CatalogoView filtros={filtrosVazios} busca="" />;
}

const ANCORA_AMBIENTE = "#filtro-ambiente";

/** Rola até o grupo "Ambiente" e leva o foco para ele (teclado e leitores de tela). */
function irParaAmbiente() {
  const grupo = document.getElementById(ANCORA_AMBIENTE.slice(1));
  if (!grupo) return;
  grupo.scrollIntoView({ block: "start" });
  grupo.focus({ preventScroll: true });
}

/** Hash atual da URL (ex.: "#filtro-ambiente"), atualizado quando muda. */
function useHash() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("hashchange", cb);
      return () => window.removeEventListener("hashchange", cb);
    },
    () => window.location.hash,
    () => "",
  );
}

function CatalogoView({ filtros, busca = "" }: { filtros: Filtros; busca?: string }) {
  const hash = useHash();
  const [painelAlternado, setPainelAberto] = useState<boolean | null>(null);
  // Vindo do menu "Ambientes", o painel de filtros já abre (inclusive no celular).
  const painelAberto = painelAlternado ?? hash === ANCORA_AMBIENTE;
  const painelId = useId();
  const buscaId = useId();

  useEffect(() => {
    if (hash === ANCORA_AMBIENTE) irParaAmbiente();
  }, [hash]);

  // Clique em "Ambientes" estando já no catálogo (o hash não muda, então não há navegação):
  // o menu dispara este evento e o catálogo reabre o painel e rola até o grupo.
  useEffect(() => {
    const onIr = () => {
      setPainelAberto(true);
      requestAnimationFrame(irParaAmbiente);
    };
    window.addEventListener(EVENTO_IR_AMBIENTE, onIr);
    return () => window.removeEventListener(EVENTO_IR_AMBIENTE, onIr);
  }, []);

  const aplicar = (novo: Filtros, novaBusca: string = busca) => {
    const params = new URLSearchParams(escreverFiltros(novo));
    const termo = novaBusca.trim();
    if (termo) params.set("q", termo);
    const qs = params.toString();
    // replaceState mantém o histórico limpo e é sincronizado com useSearchParams pelo Next.
    window.history.replaceState(null, "", (qs ? `/produtos?${qs}` : "/produtos") + window.location.hash);
  };

  const alternar = (chave: GrupoFiltro, slug: string) => {
    const atual = filtros[chave];
    aplicar({ ...filtros, [chave]: atual.includes(slug) ? atual.filter((v) => v !== slug) : [...atual, slug] });
  };

  const limpar = () => aplicar({ ...filtrosVazios, categoria: filtros.categoria, ordem: filtros.ordem }, "");

  const lista = useMemo(() => {
    const base = filtrarProdutos(produtos, filtros);
    const q = normalizarBusca(busca);
    if (!q) return base;
    return base.filter((p) => normalizarBusca(`${p.codigo} ${p.nome} ${p.resumo}`).includes(q));
  }, [filtros, busca]);
  const linha = getLinha(filtros.categoria);
  const titulo = linha?.nome ?? catalogoGeral.nome;
  const descricao = linha?.descricao ?? catalogoGeral.descricao;
  const totalFiltros = contarFiltros(filtros);

  const ativos: { chave: GrupoFiltro; slug: string; nome: string }[] = [
    ...gruposFiltro.flatMap((g) =>
      filtros[g.chave].map((slug) => ({ chave: g.chave, slug, nome: nomeOpcao(g.chave, slug) })),
    ),
  ];

  const whatsapp = whatsappUrl("Olá! Não encontrei no catálogo o item que procuro. Podem me ajudar?");

  return (
    <>
      {/* Título da página */}
      <PageHeader
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Produtos", href: "/produtos" },
          ...(linha ? [{ label: linha.nome }] : []),
        ]}
        eyebrow={linha ? "Linha de produtos" : "Catálogo Industrial"}
        watermark={linha ? "LINHA" : "CATÁLOGO"}
        title={titulo}
        description={descricao}
      >
        <a
          href={empresa.catalogoPdf}
          target="_blank"
          rel="noopener noreferrer"
          download
          aria-label="Baixar catálogo AFFMOVEIS em PDF (abre em nova aba)"
          className="mb-md inline-flex min-h-11 items-center justify-center gap-xs self-start rounded-md border border-brand bg-page px-lg py-sm text-sm font-semibold text-link transition-colors hover:border-brand hover:bg-sky hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
          </svg>
          Baixar catálogo (PDF)
        </a>
        <nav
          aria-label="Filtrar por linha"
          className="-mx-4 flex flex-nowrap gap-xs overflow-x-auto border-t border-default px-4 pt-md pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
        >
          <FilterChip
            label="Todas as linhas"
            selected={!filtros.categoria}
            onClick={() => aplicar({ ...filtros, categoria: null })}
            className="shrink-0"
          />
          {linhas.map((l) => (
            <FilterChip
              key={l.slug}
              label={l.nome}
              selected={filtros.categoria === l.slug}
              onClick={() => aplicar({ ...filtros, categoria: l.slug })}
              className="shrink-0"
            />
          ))}
        </nav>
      </PageHeader>

      <section className="brand-page">
        <Container className="flex flex-col gap-lg py-xl lg:flex-row lg:items-start lg:gap-2xl lg:py-2xl">
        {/* Botão de filtros (só abaixo de 1024 px) */}
        <Button
          variant="secondary"
          className="cursor-pointer lg:hidden"
          aria-expanded={painelAberto}
          aria-controls={painelId}
          onClick={() => setPainelAberto(!painelAberto)}
        >
          {painelAberto ? "Ocultar filtros" : "Mostrar filtros"}
          {totalFiltros > 0 && ` (${totalFiltros})`}
        </Button>

        {/* Filtros laterais */}
        <aside
          id={painelId}
          aria-label="Filtros"
          className={`${painelAberto ? "flex" : "hidden"} flex-col gap-lg brand-surface p-lg lg:sticky lg:top-24 lg:flex lg:w-[272px] lg:shrink-0`}
        >
          <div className="flex items-center justify-between gap-xs border-b border-sky pb-sm">
            <h2 className="font-sans text-xl font-extrabold text-brand-deep">Filtros</h2>
            <button
              type="button"
              onClick={limpar}
              className="min-h-11 cursor-pointer type-body-sm font-medium text-link transition-colors hover:text-primary hover:underline"
            >
              Limpar tudo
            </button>
          </div>

          {gruposFiltro.map((grupo) => (
            <fieldset
              key={grupo.chave}
              id={`filtro-${grupo.chave}`}
              tabIndex={-1}
              className="scroll-mt-24 border-b border-sky pb-sm"
            >
              <legend className="mb-xs text-xs font-semibold uppercase tracking-[0.06em] text-brand">
                {grupo.titulo}
              </legend>
              <div className="flex flex-col lg:gap-xs">
                {grupo.opcoes.map((opcao) => (
                  <Checkbox
                    key={opcao.slug}
                    label={opcao.nome}
                    name={grupo.chave}
                    value={opcao.slug}
                    checked={filtros[grupo.chave].includes(opcao.slug)}
                    onChange={() => alternar(grupo.chave, opcao.slug)}
                  />
                ))}
              </div>
            </fieldset>
          ))}
        </aside>

        {/* Resultados */}
        <section aria-label="Resultados" className="flex min-w-0 flex-1 flex-col gap-lg">
          {/* Busca por código ou nome */}
          <div className="flex items-center gap-xs">
            <label htmlFor={buscaId} className="sr-only">
              Buscar por código ou nome
            </label>
            <div className="relative flex-1">
              <input
                id={buscaId}
                type="search"
                value={busca}
                onChange={(e) => aplicar(filtros, e.target.value)}
                placeholder="Buscar por código ou nome, ex.: AFF 05"
                className="min-h-11 w-full rounded-md border border-input bg-page px-md py-xs type-body text-primary placeholder:text-secondary transition-colors hover:border-brand focus:border-focus focus:shadow-[inset_0_0_0_1px_var(--color-border-focus)] focus-visible:outline-none"
              />
            </div>
            {busca.trim() !== "" && (
              <button
                type="button"
                onClick={() => aplicar(filtros, "")}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-sky bg-page px-md text-sm font-semibold text-link transition-colors hover:border-brand hover:bg-sky hover:text-primary"
              >
                Limpar busca
              </button>
            )}
          </div>

          {ativos.length > 0 && (
            <div className="flex flex-wrap items-center gap-xs">
              {ativos.map((a) => (
                <FilterChip
                  key={`${a.chave}-${a.slug}`}
                  label={a.nome}
                  selected
                  removable
                  onClick={() => alternar(a.chave, a.slug)}
                />
              ))}
              <button
                type="button"
                onClick={limpar}
                className="min-h-11 cursor-pointer px-2xs type-body-sm text-link hover:underline"
              >
                Limpar tudo
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-md border-b border-sky pb-md">
            <p aria-live="polite" className="flex items-baseline gap-xs text-primary">
              <span className="font-sans text-2xl font-extrabold tabular-nums text-brand">{lista.length}</span>
              <span className="text-sm font-medium text-secondary">
                {lista.length === 1 ? "produto listado" : "produtos listados"}
              </span>
            </p>
            <label className="flex items-center gap-xs type-body-sm text-secondary">
              <span className="text-sm font-medium">Ordenar por:</span>
              <select
                value={filtros.ordem}
                onChange={(e) => aplicar({ ...filtros, ordem: e.target.value as Ordem })}
                className="min-h-11 cursor-pointer rounded-md border border-input bg-page px-sm py-2xs type-body-sm text-primary transition-colors hover:border-brand focus-visible:border-focus"
              >
                {ordens.map((o) => (
                  <option key={o.slug} value={o.slug}>
                    {o.nome}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {lista.length > 0 ? (
            <ul className="grid gap-lg sm:grid-cols-2 xl:grid-cols-3">
              {lista.map((p, i) => (
                <li key={p.slug} className="flex">
                  <ProductCard produto={p} index={i} prioridade={i < 3} className="w-full" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="brand-surface flex flex-col items-start gap-sm p-xl">
              <h2 className="font-sans text-xl font-extrabold text-brand-deep">Nenhum produto encontrado</h2>
              <p className="type-body text-secondary">
                Tente ajustar o termo de busca ou limpe os filtros para ver o catálogo completo.
              </p>
              <button
                type="button"
                onClick={limpar}
                className="hm-btn inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-brand bg-page px-lg py-sm text-sm font-semibold text-primary"
              >
                Limpar filtros
              </button>
            </div>
          )}

          {/* Banner "Não encontrou o que procura?" */}
          <div className="brand-surface-tint flex flex-col gap-lg px-lg py-lg md:flex-row md:items-center md:justify-between md:px-xl">
            <div className="flex flex-1 flex-col gap-xs">
              <Eyebrow>Sob medida</Eyebrow>
              <h2 className="font-sans text-2xl font-extrabold text-brand-deep">
                Não encontrou o que procura?
              </h2>
              <p className="type-body-sm text-secondary">
                Fale com nosso time comercial: também fabricamos peças sob medida, como balcões, quadros e armários.
              </p>
            </div>
            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hm-btn inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-transparent bg-action px-lg py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action-hover)]"
              >
                Falar com o comercial
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <Link
                href="/contato"
                className="hm-btn inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-transparent bg-action px-lg py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action-hover)]"
              >
                Falar com o comercial
              </Link>
            )}
          </div>
        </section>
      </Container>
      </section>

      <FinalCta />
    </>
  );
}
