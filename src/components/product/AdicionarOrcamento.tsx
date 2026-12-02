"use client";

import { useEffect, useRef, useState } from "react";
import { coresEstrutura, coresTampo, type Produto } from "@/content/products";
import { cn } from "@/lib/cn";
import { orcamento } from "@/lib/orcamento";

/**
 * Botão "Adicionar ao orçamento" em pílula (cards de produto e herói do catálogo).
 * Feedback "Adicionado ✓" por 2,5 s; o contador do header sobe na hora (store do orçamento).
 */
export function AdicionarOrcamento({
  produto,
  className,
  compacto = false,
}: {
  produto: Pick<Produto, "slug" | "codigo" | "nome" | "coresEstrutura" | "coresTampo">;
  className?: string;
  compacto?: boolean;
}) {
  const [feito, setFeito] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const adicionar = () => {
    orcamento.adicionar({
      slug: produto.slug,
      codigo: produto.codigo,
      nome: produto.nome,
      corEstrutura: coresEstrutura.find((c) => c.slug === produto.coresEstrutura[0])?.nome,
      corTampo: coresTampo.find((c) => c.slug === produto.coresTampo[0])?.nome,
      quantidade: 1,
    });
    setFeito(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeito(false), 2500);
  };

  return (
    <>
      <button
        type="button"
        onClick={adicionar}
        aria-label={`${feito ? "Adicionado ao orçamento" : "Adicionar ao orçamento"}: ${produto.nome}`}
        className={cn(
          "inline-flex min-h-11 cursor-pointer items-center justify-center gap-xs rounded-full px-md text-sm font-semibold text-on-action shadow-[0_8px_18px_-8px_rgb(214_40_57/0.7)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
          feito ? "bg-brand" : "bg-action hover:bg-action-hover",
          compacto && "min-h-10 px-sm text-xs",
          className,
        )}
      >
        <span aria-hidden="true" className="text-base leading-none">
          {feito ? "✓" : "+"}
        </span>
        {feito ? "Adicionado" : "Adicionar ao orçamento"}
      </button>
      <span role="status" className="sr-only">
        {feito ? `${produto.nome} adicionado ao orçamento.` : ""}
      </span>
    </>
  );
}
