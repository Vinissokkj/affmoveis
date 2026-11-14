import type { CSSProperties } from "react";

/**
 * Passos numerados no padrão editorial da Cena 07 da Home:
 * linha animada no topo, numeral monumental vazado (.hm-outline) e entrada em cascata.
 */
export function StepList({ steps }: { steps: { titulo: string; texto: string }[] }) {
  return (
    <ol className="grid gap-xl md:grid-cols-3 md:gap-lg lg:gap-2xl">
      {steps.map((passo, i) => (
        <li key={passo.titulo} className="flex flex-col gap-md">
          <span
            data-reveal="line"
            style={{ "--d": `${i * 150}ms` } as CSSProperties}
            aria-hidden="true"
            className="block h-px w-full bg-brand"
          />
          <span
            data-reveal="up"
            style={{ "--d": `${i * 150 + 80}ms` } as CSSProperties}
            aria-hidden="true"
            className="hm-outline font-editorial text-[4.5rem] leading-none tracking-[0.04em] lg:text-[6rem]"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div
            data-reveal="up"
            style={{ "--d": `${i * 150 + 160}ms` } as CSSProperties}
            className="flex flex-col gap-xs"
          >
            <h3 className="font-editorial text-2xl font-semibold text-primary sm:text-3xl">
              <span className="sr-only">Passo {i + 1}: </span>
              {passo.titulo}
            </h3>
            <p className="type-body text-secondary">{passo.texto}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
