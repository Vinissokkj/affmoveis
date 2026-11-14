import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * SplitText — divide um texto em palavras (ou letras) para a animação em cascata,
 * em que cada parte sobe de dentro de uma máscara.
 *
 * O resultado é só visual (aria-hidden): quem usa o componente deve repetir o texto
 * inteiro para leitores de tela, em um <span className="sr-only">.
 *
 * - Dentro de um elemento com data-reveal="split", anima quando ele entra na tela.
 * - Com a classe "hm-load" (hero), anima ao carregar a página.
 * `inicio` continua a contagem da cascata quando um título tem vários trechos.
 */
export type SplitTextProps = {
  texto: string;
  por?: "palavra" | "letra";
  inicio?: number;
  className?: string;
};

export function SplitText({ texto, por = "palavra", inicio = 0, className }: SplitTextProps) {
  const palavras = texto.split(" ").filter(Boolean);
  let indice = inicio;

  return (
    <span aria-hidden="true" className={cn("hm-split", className)}>
      {palavras.map((palavra, p) => (
        <span key={`${palavra}-${p}`}>
          <span className="hm-w">
            {por === "letra" ? (
              Array.from(palavra).map((letra, l) => (
                <span key={l} className="hm-c" style={{ "--i": indice++ } as CSSProperties}>
                  {letra}
                </span>
              ))
            ) : (
              <span className="hm-c" style={{ "--i": indice++ } as CSSProperties}>
                {palavra}
              </span>
            )}
          </span>
          {p < palavras.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

/** Quantas partes o SplitText gera: serve para encadear a cascata entre trechos. */
export function contarPartes(texto: string, por: "palavra" | "letra" = "palavra") {
  const palavras = texto.split(" ").filter(Boolean);
  return por === "letra" ? palavras.join("").length : palavras.length;
}
