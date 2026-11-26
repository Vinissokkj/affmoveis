"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Descritivo técnico com seletor de tamanho (único trecho client da aba).
 * Recebe os textos já gerados no servidor, um por tamanho; mostra o selecionado (padrão: o primeiro).
 * Exibe o resumo; "Ver descritivo completo" troca para o texto completo, e "Copiar" sempre entrega o completo.
 */
export type DescritivoOpcao = {
  slug: string;
  nome: string;
  titulo: string;
  secoes: { titulo: string; texto: string }[];
  resumo: { titulo: string; texto: string }[];
  textoPlano: string;
};

export function DescritivoTecnico({ opcoes }: { opcoes: DescritivoOpcao[] }) {
  const [slug, setSlug] = useState(opcoes[0].slug);
  const [completo, setCompleto] = useState(false);
  const [copia, setCopia] = useState<"ok" | "erro" | null>(null);
  const atual = opcoes.find((o) => o.slug === slug) ?? opcoes[0];
  const secoes = completo ? atual.secoes : atual.resumo;

  const escolher = (s: string) => {
    setSlug(s);
    setCopia(null);
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(atual.textoPlano);
      setCopia("ok");
    } catch {
      setCopia("erro");
    }
  };

  return (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-col gap-md sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-xs">
          <span id="descritivo-tamanho" className="text-xs font-semibold uppercase tracking-[0.06em] text-secondary">
            Tamanho
          </span>
          <div role="group" aria-labelledby="descritivo-tamanho" className="flex flex-wrap gap-xs">
            {opcoes.map((o) => (
              <button
                key={o.slug}
                type="button"
                aria-pressed={o.slug === atual.slug}
                onClick={() => escolher(o.slug)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-md border px-lg py-sm type-body-strong transition-colors duration-300",
                  o.slug === atual.slug
                    ? "border-brand bg-brand text-on-brand"
                    : "border-sky bg-page text-primary hover:border-brand hover:bg-sky",
                )}
              >
                {o.nome}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2xs sm:items-end">
          <div className="flex flex-wrap gap-xs">
            <button
              type="button"
              aria-pressed={completo}
              onClick={() => setCompleto((c) => !c)}
              className="min-h-11 cursor-pointer rounded-md border border-sky bg-page px-lg py-sm text-sm font-semibold text-primary transition-colors hover:border-brand hover:bg-sky"
            >
              {completo ? "Ver resumo" : "Ver descritivo completo"}
            </button>
            <button
              type="button"
              onClick={copiar}
              className="min-h-11 cursor-pointer rounded-md border border-brand bg-page px-lg py-sm text-sm font-semibold text-primary transition-colors hover:bg-sky"
            >
              Copiar descritivo completo
            </button>
          </div>
          <p role="status" className="type-caption text-secondary">
            {copia === "ok" && "Descritivo completo copiado."}
            {copia === "erro" && "Não foi possível copiar. Selecione o texto e copie manualmente."}
          </p>
        </div>
      </div>

      <article className="brand-surface-tint flex max-w-[860px] flex-col gap-md p-md md:p-lg">
        <h3 className="type-body-strong text-primary">{atual.titulo}</h3>
        {secoes.map((s) => (
          <p key={s.titulo} className="type-body text-secondary">
            <strong className="type-body-strong text-primary">{s.titulo}</strong> – {s.texto}
          </p>
        ))}
      </article>
    </div>
  );
}
