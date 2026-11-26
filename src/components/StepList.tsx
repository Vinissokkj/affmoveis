/**
 * Passos numerados em cartões brancos: linha amarela no topo e numeral royal sequencial.
 */
export function StepList({ steps }: { steps: { titulo: string; texto: string }[] }) {
  return (
    <ol className="grid gap-xl md:grid-cols-3 md:gap-lg lg:gap-2xl">
      {steps.map((passo, i) => (
        <li key={passo.titulo} className="brand-surface brand-card-bar group flex flex-col gap-md rounded-lg p-lg">
          <span aria-hidden="true" className="block h-1 w-full bg-accent" />
          <span
            aria-hidden="true"
            className="type-display text-[3.5rem] leading-none text-brand lg:text-[4.5rem]"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-xs">
            <h3 className="text-xl font-bold tracking-[-0.01em] text-brand-deep sm:text-2xl">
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
