"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { MiniaturaProduto } from "@/components/quote/QuoteItemsTable";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { orcamento, plural } from "@/lib/orcamento";

/* Tipos espelham o contrato de POST /api/assistente (src/lib/assistente/tipos.ts). */
type ItemSugerido = {
  slug: string;
  codigo: string;
  nome: string;
  quantidade: number;
  pessoas?: number;
  lugares?: number;
  ambiente?: string;
};

type RespostaAssistente = {
  itens: ItemSugerido[];
  perguntas: string[];
  naoAtendidos: string[];
};

export type CoresProduto = { corEstrutura?: string; corTampo?: string };

const MAX_TEXTO = 2000;
const EXEMPLO =
  "Ex.: Vamos abrir 3 salas de educação infantil com 30 crianças cada. Precisamos de mesas e cadeiras para elas e de um armário por sala.";

export function AssistenteOrcamento({
  coresPorSlug,
  imagensPorSlug,
}: {
  coresPorSlug: Record<string, CoresProduto>;
  imagensPorSlug: Record<string, MiniaturaProduto>;
}) {
  const [texto, setTexto] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [resposta, setResposta] = useState<RespostaAssistente | null>(null);
  const [itens, setItens] = useState<ItemSugerido[]>([]);
  const [aviso, setAviso] = useState("");

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!texto.trim() || carregando) return;
    setCarregando(true);
    setErro("");
    setAviso("");
    try {
      const r = await fetch("/api/assistente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto }),
      });
      const dados = await r.json();
      if (!r.ok) {
        setErro(dados.erro || "Não foi possível montar a sugestão. Tente novamente.");
        setResposta(null);
        setItens([]);
        return;
      }
      setResposta(dados);
      setItens(dados.itens);
    } catch {
      setErro("Não foi possível montar a sugestão. Verifique sua conexão e tente novamente.");
    } finally {
      setCarregando(false);
    }
  };

  const adicionarTodos = () => {
    for (const i of itens) {
      orcamento.adicionar({
        slug: i.slug,
        codigo: i.codigo,
        nome: i.nome,
        ...coresPorSlug[i.slug],
        quantidade: i.quantidade,
      });
    }
    setAviso(`${plural(itens.length, "item adicionado", "itens adicionados")} ao orçamento.`);
    setItens([]);
  };

  return (
    <section
      aria-labelledby="assistente-titulo"
      className="flex flex-col gap-md rounded-lg border border-sky bg-page p-md sm:p-lg print:hidden"
    >
      <h2 id="assistente-titulo" className="font-sans text-xl font-extrabold text-brand-deep">
        Descreva o que sua escola precisa
      </h2>

      <form onSubmit={enviar} className="flex flex-col gap-sm">
        <label htmlFor="assistente-texto" className="type-body-sm font-medium text-primary">
          O que você precisa mobiliar
        </label>
        <textarea
          id="assistente-texto"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          maxLength={MAX_TEXTO}
          rows={4}
          placeholder={EXEMPLO}
          aria-describedby="assistente-contador assistente-aviso"
          className="w-full rounded-md border border-input bg-page p-sm type-body text-primary focus:border-focus"
        />
        <div className="flex flex-col gap-xs sm:flex-row sm:items-start sm:justify-between">
          <p id="assistente-aviso" className="type-caption text-secondary">
            Seu texto é processado por um serviço de IA. Não inclua dados pessoais.{" "}
            <Link href="/privacidade" className="text-link underline hover:text-brand">
              Saiba mais
            </Link>
          </p>
          <p id="assistente-contador" className="shrink-0 type-caption tabular-nums text-secondary">
            {texto.length}/{MAX_TEXTO} caracteres
          </p>
        </div>
        <button
          type="submit"
          disabled={carregando || !texto.trim()}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center self-start rounded-md bg-brand px-xl py-sm type-button text-on-brand transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {carregando ? "Montando sugestão…" : "Sugerir itens"}
        </button>
      </form>

      <div aria-live="polite" className="flex flex-col gap-sm">
        {carregando && <p className="type-body-sm text-secondary">Montando sugestão…</p>}
        {erro && (
          <p role="alert" className="rounded-md border border-error bg-page px-md py-sm type-body-sm text-error">
            {erro}
          </p>
        )}
        {aviso && (
          <p className="rounded-md border border-sky bg-sky p-sm type-body-sm font-semibold text-primary">{aviso}</p>
        )}
      </div>

      {resposta && (
        <div className="flex flex-col gap-md">
          {itens.length > 0 && (
            <div className="flex flex-col gap-sm">
              <h3 className="type-body-strong text-primary">Itens sugeridos</h3>
              <ul className="divide-y divide-sky">
                {itens.map((item, idx) => {
                  const imagem = imagensPorSlug[item.slug];
                  return (
                    <li key={item.slug} className="flex flex-col gap-sm py-sm sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-md">
                        <div className="relative size-14 shrink-0 rounded-lg border border-sky bg-page">
                          {imagem?.src && (
                            <Image
                              src={imagem.src}
                              alt={imagem.alt || item.nome}
                              fill
                              sizes="56px"
                              className="object-contain p-1 mix-blend-multiply"
                            />
                          )}
                        </div>
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <span className="type-body-strong text-primary">{item.nome}</span>
                          <span className="type-body-sm text-secondary">
                            COD. {item.codigo}
                            {item.pessoas && item.lugares
                              ? ` · para ${item.pessoas} pessoas, ${item.lugares} por unidade`
                              : ""}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-sm">
                        <QuantityStepper
                          compact
                          value={item.quantidade}
                          onChange={(q) =>
                            setItens((lista) => lista.map((i, j) => (j === idx ? { ...i, quantidade: q } : i)))
                          }
                          label={`Quantidade de ${item.nome}`}
                        />
                        <button
                          type="button"
                          onClick={() => setItens((lista) => lista.filter((_, j) => j !== idx))}
                          aria-label={`Remover ${item.nome} da sugestão`}
                          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-md px-sm text-sm font-medium text-secondary transition-colors hover:bg-sky-soft hover:text-error"
                        >
                          Remover
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                onClick={adicionarTodos}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center self-start rounded-md bg-action px-xl py-sm type-button text-on-action shadow-xs transition-colors hover:bg-action-hover hover:text-on-action-hover"
              >
                Adicionar ao orçamento
              </button>
            </div>
          )}

          {resposta.perguntas.length > 0 && (
            <div className="flex flex-col gap-xs">
              <h3 className="type-body-strong text-primary">Precisamos saber</h3>
              <ul className="ml-lg flex list-disc flex-col gap-2xs type-body-sm text-secondary">
                {resposta.perguntas.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {resposta.naoAtendidos.length > 0 && (
            <div className="flex flex-col gap-xs">
              <h3 className="type-body-strong text-primary">Não fabricamos</h3>
              <ul className="ml-lg flex list-disc flex-col gap-2xs type-body-sm text-secondary">
                {resposta.naoAtendidos.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
