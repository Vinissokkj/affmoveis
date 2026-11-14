"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { FinalCta } from "@/components/FinalCta";
import { CAPS, Eyebrow } from "@/components/home/EditorialTitle";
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
import { cn } from "@/lib/cn";
import { EVENTO_IR_AMBIENTE } from "@/lib/eventos";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Catálogo — Figma "Catálogo — Desktop 1440" (nó 5:6).
 * O estado dos filtros vive na URL (?faixa=…), então a busca pode ser compartilhada.
 */

/** Lê os filtros da URL. Deve ficar dentro de <Suspense> (ver page.tsx). */
export function Catalogo() {
  const searchParams = useSearchParams();
  const filtros = useMemo(() => lerFiltros(searchParams), [searchParams]);
  return <CatalogoView filtros={filtros} />;
}

/** Versão sem filtros, usada no HTML inicial (pré-renderizado). */
export function CatalogoInicial() {
  return <CatalogoView filtros={filtrosVazios} />;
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

function CatalogoView({ filtros }: { filtros: Filtros }) {
  const hash = useHash();
  const [painelAlternado, setPainelAberto] = useState<boolean | null>(null);
  // Vindo do menu "Ambientes", o painel de filtros já abre (inclusive no celular).
  const painelAberto = painelAlternado ?? hash === ANCORA_AMBIENTE;
  const painelId = useId();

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

  const aplicar = (novo: Filtros) => {
    const qs = escreverFiltros(novo);
    // replaceState mantém o histórico limpo e é sincronizado com useSearchParams pelo Next.
    window.history.replaceState(null, "", (qs ? `/produtos?${qs}` : "/produtos") + window.location.hash);
  };

  const alternar = (chave: GrupoFiltro, slug: string) => {
    const atual = filtros[chave];
    aplicar({ ...filtros, [chave]: atual.includes(slug) ? atual.filter((v) => v !== slug) : [...atual, slug] });
  };

  const limpar = () => aplicar({ ...filtrosVazios, categoria: filtros.categoria, ordem: filtros.ordem });

  const lista = useMemo(() => filtrarProdutos(produtos, filtros), [filtros]);
  const linha = getLinha(filtros.categoria);
  const titulo = linha?.nome ?? catalogoGeral.nome;
  const descricao = linha?.descricao ?? catalogoGeral.descricao;
  const totalFiltros = contarFiltros(filtros);

  const ativos: { chave: GrupoFiltro | "ata"; slug: string; nome: string }[] = [
    ...gruposFiltro.flatMap((g) =>
      filtros[g.chave].map((slug) => ({ chave: g.chave, slug, nome: nomeOpcao(g.chave, slug) })),
    ),
    ...(filtros.ata ? [{ chave: "ata" as const, slug: "1", nome: "Disponível em ata" }] : []),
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
        eyebrow={linha ? "Linha de Produção" : "Catálogo Industrial"}
        watermark={linha ? "LINHA" : "CATÁLOGO"}
        title={titulo}
        description={descricao}
      >
        <nav aria-label="Filtrar por linha" className="flex flex-wrap gap-xs border-t border-default pt-md">
          <FilterChip
            label="Todas as linhas"
            selected={!filtros.categoria}
            onClick={() => aplicar({ ...filtros, categoria: null })}
          />
          {linhas.map((l) => (
            <FilterChip
              key={l.slug}
              label={l.nome}
              selected={filtros.categoria === l.slug}
              onClick={() => aplicar({ ...filtros, categoria: l.slug })}
            />
          ))}
        </nav>
      </PageHeader>

      <section className="border-b border-dashed border-cream bg-page">
        <Container className="flex flex-col gap-lg py-2xl lg:flex-row lg:items-start lg:gap-2xl lg:border-x lg:border-dashed lg:border-cream">
        {/* Botão de filtros (só abaixo de 1024 px) */}
        <Button
          variant="secondary"
          className="lg:hidden"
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
          className={`${painelAberto ? "flex" : "hidden"} flex-col gap-lg rounded-lg border border-default bg-page p-lg shadow-card-hover lg:sticky lg:top-24 lg:flex lg:w-[272px] lg:shrink-0`}
        >
          <div className="flex items-center justify-between gap-xs border-b border-default pb-sm">
            <h2 className="font-sans text-xl font-semibold text-primary">Filtros</h2>
            <button
              type="button"
              onClick={limpar}
              className="min-h-11 type-body-sm font-medium text-link transition-colors hover:text-primary hover:underline lg:min-h-0"
            >
              Limpar tudo
            </button>
          </div>

          {gruposFiltro.map((grupo) => (
            <fieldset
              key={grupo.chave}
              id={`filtro-${grupo.chave}`}
              tabIndex={-1}
              className="scroll-mt-24 border-b border-default pb-sm"
            >
              <legend className={cn("mb-xs text-brand", CAPS)}>{grupo.titulo}</legend>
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

          <fieldset className="pb-xs">
            <legend className={cn("mb-xs text-brand", CAPS)}>Compra pública</legend>
            <Checkbox
              label="Disponível em ata de registro de preços"
              name="ata"
              checked={filtros.ata}
              onChange={() => aplicar({ ...filtros, ata: !filtros.ata })}
            />
          </fieldset>
        </aside>

        {/* Resultados */}
        <section aria-label="Resultados" className="flex min-w-0 flex-1 flex-col gap-lg">
          {ativos.length > 0 && (
            <div className="flex flex-wrap items-center gap-xs">
              {ativos.map((a) => (
                <FilterChip
                  key={`${a.chave}-${a.slug}`}
                  label={a.nome}
                  selected
                  removable
                  onClick={() =>
                    a.chave === "ata" ? aplicar({ ...filtros, ata: false }) : alternar(a.chave, a.slug)
                  }
                />
              ))}
              <button
                type="button"
                onClick={limpar}
                className="min-h-11 px-2xs type-body-sm text-link hover:underline"
              >
                Limpar tudo
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-md border-b border-default pb-md">
            <p aria-live="polite" className="flex items-baseline gap-xs text-primary">
              <span className="font-sans text-2xl font-semibold tabular-nums">{lista.length}</span>
              <span className={cn("text-secondary", CAPS)}>
                {lista.length === 1 ? "produto listado" : "produtos listados"}
              </span>
            </p>
            <label className="flex items-center gap-xs type-body-sm text-secondary">
              <span className={CAPS}>Ordenar por:</span>
              <select
                value={filtros.ordem}
                onChange={(e) => aplicar({ ...filtros, ordem: e.target.value as Ordem })}
                className="min-h-11 cursor-pointer rounded-md border border-input bg-page px-sm py-2xs type-body-sm text-primary transition-colors hover:border-brand focus-visible:border-focus lg:min-h-9"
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
                  <ProductCard produto={p} index={i} className="w-full" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-sm rounded-lg border border-default bg-subtle p-xl">
              <h2 className="font-sans text-xl font-semibold text-primary">Nenhum produto com esses filtros</h2>
              <p className="type-body text-secondary">Remova algum filtro ou limpe todos para ver o catálogo completo.</p>
              <button
                type="button"
                onClick={limpar}
                className={cn(
                  "hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-brand bg-page px-lg py-sm text-primary",
                  CAPS,
                )}
              >
                Limpar filtros
              </button>
            </div>
          )}

          {/* Banner "Não encontrou o que procura?" */}
          <div
            data-reveal="up"
            className="flex flex-col gap-lg rounded-lg border border-dashed border-cream bg-subtle px-lg py-lg md:flex-row md:items-center md:justify-between md:px-xl"
          >
            <div className="flex flex-1 flex-col gap-xs">
              <Eyebrow>Sob medida</Eyebrow>
              <h2 className="font-sans text-2xl font-semibold text-primary">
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
                className={cn(
                  "hm-btn inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-brand bg-brand px-lg py-sm text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
                  CAPS,
                )}
              >
                Falar com o comercial
              </a>
            ) : (
              <Link
                href="/contato"
                className={cn(
                  "hm-btn inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-brand bg-brand px-lg py-sm text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
                  CAPS,
                )}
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
