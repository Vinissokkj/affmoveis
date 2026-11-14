"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { orcamento, type NovoItem } from "@/lib/orcamento";

/**
 * "Adicionar ao orçamento" (Product Card e página de produto).
 * Adiciona o item ao carrinho; o contador do cabeçalho atualiza na hora.
 * Por 2,5 s o botão confirma "Adicionado ao orçamento ✓" e um aviso é lido por leitores de tela.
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
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const adicionar = () => {
    orcamento.adicionar(item);
    setAdicionado(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdicionado(false), 2500);
  };

  return (
    <>
      <Button variant="primary" fullWidth={fullWidth} className={className} onClick={adicionar}>
        {adicionado ? (
          <>
            Adicionado ao orçamento <span aria-hidden="true">✓</span>
          </>
        ) : (
          "Adicionar ao orçamento"
        )}
      </Button>
      <span role="status" className="sr-only">
        {adicionado ? `${item.nome}: ${item.quantidade} ${item.quantidade === 1 ? "unidade adicionada" : "unidades adicionadas"} ao orçamento.` : ""}
      </span>
    </>
  );
}
