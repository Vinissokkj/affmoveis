"use client";

import { useId, useState } from "react";
import { AddToQuoteButton } from "@/components/quote/AddToQuoteButton";
import { Button } from "@/components/ui/Button";
import { ColorSwatches, type SwatchOption } from "@/components/ui/ColorSwatches";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { whatsappUrl } from "@/lib/whatsapp";

/** Quantidade inicial exibida no Figma (nó 7:70). */
export const QUANTIDADE_INICIAL = 100;

export type ProductOptionsProps = {
  produto: {
    slug: string;
    codigo: string;
    nome: string;
  };
  estruturas: readonly SwatchOption[];
  tampos: readonly SwatchOption[];
  /** Paleta de resina: só informativa (não entra no orçamento). */
  resinas?: readonly SwatchOption[];
};

/**
 * Opções do produto em cartão branco limpo (100% Tema Claro).
 */
export function ProductOptions({ produto, estruturas, tampos, resinas = [] }: ProductOptionsProps) {

  const [corEstrutura, setCorEstrutura] = useState<string>(estruturas[0]?.slug ?? "");
  const [corTampo, setCorTampo] = useState<string>(tampos[0]?.slug ?? "");
  const [quantidade, setQuantidade] = useState(QUANTIDADE_INICIAL);
  const qtdId = useId();

  const whatsapp = whatsappUrl(
    `Olá! Tenho uma dúvida sobre o item COD. ${produto.codigo} — ${produto.nome}.`,
  );

  return (
    <div
      data-reveal="up"
      className="flex flex-col gap-md rounded-lg border border-default bg-page p-lg shadow-card-hover"
    >
      {estruturas.length > 0 && (
        <ColorSwatches
          legend="Cor da estrutura"
          name="cor-estrutura"
          options={estruturas}
          value={corEstrutura}
          onChange={setCorEstrutura}
        />
      )}
      {tampos.length > 0 && (
        <ColorSwatches
          legend="Cor do tampo (fórmica)"
          name="cor-tampo"
          options={tampos}
          value={corTampo}
          onChange={setCorTampo}
        />
      )}
      {resinas.length > 0 && (
        <div className="flex flex-col gap-xs">
          <p className="type-body-strong text-primary">Cores da resina (assento, encosto e tampo)</p>
          <ul className="flex flex-wrap gap-xs">
            {resinas.map((cor) => (
              <li
                key={cor.slug}
                className="inline-flex items-center gap-xs rounded-full border border-default bg-subtle px-sm py-2xs type-body-sm text-primary"
              >
                <span
                  aria-hidden="true"
                  style={{ background: cor.amostra }}
                  className="size-4 rounded-full border border-default"
                />
                {cor.nome}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-xs">
        <label htmlFor={qtdId} className="type-body-strong text-primary">
          Quantidade
        </label>
        <QuantityStepper
          id={qtdId}
          value={quantidade}
          onChange={setQuantidade}
          label={`Quantidade de ${produto.nome}`}
          className="self-start"
        />
      </div>

      <div className="flex flex-col gap-xs pt-2xs">
        <AddToQuoteButton
          item={{
            slug: produto.slug,
            codigo: produto.codigo,
            nome: produto.nome,
            corEstrutura: estruturas.find((c) => c.slug === corEstrutura)?.nome,
            corTampo: tampos.find((c) => c.slug === corTampo)?.nome,
            quantidade,
          }}
        />
        <Button variant="tertiary" fullWidth href={whatsapp ?? "/contato"}>
          Dúvida sobre este item? Falar no WhatsApp
        </Button>
      </div>
    </div>
  );
}
