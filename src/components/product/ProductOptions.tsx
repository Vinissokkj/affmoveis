"use client";

import { useId, useState } from "react";
import { AddToQuoteButton } from "@/components/quote/AddToQuoteButton";
import { Button } from "@/components/ui/Button";
import { ColorSwatches, type SwatchOption } from "@/components/ui/ColorSwatches";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { whatsappUrl } from "@/lib/whatsapp";

/** Quantidade inicial exibida no Figma (nó 7:70). */
export const QUANTIDADE_INICIAL = 100;
const NOTA_CORES = "Cores ilustrativas: [confirmar paleta real de fabricação]";

export type ProductOptionsProps = {
  produto: {
    slug: string;
    codigo: string;
    nome: string;
  };
  estruturas: readonly SwatchOption[];
  tampos: readonly SwatchOption[];
};

/**
 * Opções do produto em cartão branco limpo (100% Tema Claro).
 */
export function ProductOptions({ produto, estruturas, tampos }: ProductOptionsProps) {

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
          note={NOTA_CORES}
        />
      )}
      {tampos.length > 0 && (
        <ColorSwatches
          legend="Cor do tampo (fórmica)"
          name="cor-tampo"
          options={tampos}
          value={corTampo}
          onChange={setCorTampo}
          note={NOTA_CORES}
        />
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
