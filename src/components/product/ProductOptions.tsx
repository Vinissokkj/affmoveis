"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ColorSwatches, type SwatchOption } from "@/components/ui/ColorSwatches";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";

export type ProductOptionsProps = {
  produto: {
    codigo: string;
    nome: string;
  };
  estruturas: readonly SwatchOption[];
  tampos: readonly SwatchOption[];
  /** Paleta de resina: só informativa (não entra na mensagem). */
  resinas?: readonly SwatchOption[];
};

/**
 * Cores do produto e botão do WhatsApp (a mensagem leva o modelo e as cores escolhidas), em cartão branco (.brand-surface) sobre o fundo de página.
 */
export function ProductOptions({ produto, estruturas, tampos, resinas = [] }: ProductOptionsProps) {
  const [corEstrutura, setCorEstrutura] = useState<string>(estruturas[0]?.slug ?? "");
  const [corTampo, setCorTampo] = useState<string>(tampos[0]?.slug ?? "");

  const nomeEstrutura = estruturas.find((c) => c.slug === corEstrutura)?.nome;
  const nomeTampo = tampos.find((c) => c.slug === corTampo)?.nome;
  const cores = [nomeEstrutura && `estrutura ${nomeEstrutura}`, nomeTampo && `tampo ${nomeTampo}`]
    .filter(Boolean)
    .join(", ");
  const whatsapp = whatsappUrl(
    `Olá! Vim pelo site e gostaria de um orçamento do produto ${produto.nome} (${produto.codigo})${cores && `, cor: ${cores}`}.`,
  );

  return (
    <div className="brand-surface flex flex-col gap-md p-lg">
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
                className="inline-flex items-center gap-xs rounded-full border border-sky bg-sky-soft px-sm py-2xs type-body-sm text-primary"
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

      <Button fullWidth href={whatsapp ?? "/contato"}>
        <WhatsAppIcon className="size-5" />
        Pedir orçamento no WhatsApp
      </Button>
    </div>
  );
}
