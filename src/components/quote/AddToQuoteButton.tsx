"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { orcamento, type NovoItem } from "@/lib/orcamento";

/**
 * "Adicionar ao orçamento" (Product Card e página de produto).
 * Adiciona o item ao carrinho; o contador do cabeçalho atualiza na hora.
 * Exibe confirmação inline com atalho direto para "/orcamento".
 */
export function AddToQuoteButton({
  item,
  fullWidth = true,
  className,
}: {
  item: NovoItem;
  fullWidth?: boolean;
  className?: string;
}) {
  const [adicionado, setAdicionado] = useState(false);
  const [jaAdicionado, setJaAdicionado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const adicionar = () => {
    orcamento.adicionar(item);
    setAdicionado(true);
    setJaAdicionado(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdicionado(false), 3000);
  };

  return (
    <div className={fullWidth ? "flex w-full flex-col gap-xs" : "flex flex-col gap-xs"}>
      <Button
        variant="primary"
        fullWidth={fullWidth}
        className={className ? `cursor-pointer ${className}` : "cursor-pointer"}
        onClick={adicionar}
      >
        {adicionado ? (
          <>
            Adicionado ao orçamento <span aria-hidden="true">✓</span>
          </>
        ) : (
          "Adicionar ao orçamento"
        )}
      </Button>
      {jaAdicionado && (
        <div className="flex items-center justify-between gap-xs rounded-md border border-brand/30 bg-sky-soft px-sm py-2xs text-sm">
          <span className="font-medium text-brand-deep">Item na lista</span>
          <Link
            href="/orcamento"
            className="inline-flex min-h-11 shrink-0 items-center font-semibold text-link underline-offset-2 hover:text-primary hover:underline"
          >
            Ver orçamento
          </Link>
        </div>
      )}
      <span role="status" className="sr-only">
        {adicionado
          ? `${item.nome}: ${item.quantidade} ${item.quantidade === 1 ? "unidade adicionada" : "unidades adicionadas"} ao orçamento.`
          : ""}
      </span>
    </div>
  );
}
