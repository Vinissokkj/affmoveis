"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { MiniaturaProduto } from "@/components/quote/QuoteItemsTable";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import {
  MAX_MENSAGENS,
  MAX_TEXTO_ASSISTENTE,
  MAX_TEXTO_USUARIO,
  type ItemSugerido,
  type Mensagem,
  type OpcaoCatalogo,
  type RespostaAssistente,
} from "@/lib/assistente/tipos";
import { cn } from "@/lib/cn";
import { descreverCores, idDoItem, orcamento, plural } from "@/lib/orcamento";
import { whatsappUrl } from "@/lib/whatsapp";

export type CoresProduto = { corEstrutura?: string; corTampo?: string };

/** `aviso` é a confirmação de itens adicionados: só aparece na tela. */
type Fala =
  | { papel: "usuario"; texto: string }
  | { papel: "assistente"; resposta: RespostaAssistente }
  | { papel: "aviso"; texto: string };

const EXEMPLOS = [
  "Sala de educação infantil para 30 crianças, com mesas hexagonais",
  "Refeitório para 120 alunos",
  "35 cadeiras universitárias com prancheta e 2 armários",
];

const ERRO_PADRAO = "Não foi possível responder. Verifique sua conexão e tente de novo.";

const cores = (i: ItemSugerido) => (i.corEstrutura || i.corTampo ? descreverCores(i) : "");

/** Texto da resposta no histórico: leva a lista com as edições feitas na tela. */
function textoDaResposta({ mensagem, perguntas, itens, opcoes }: RespostaAssistente) {
  const outras = opcoes.map((o) => `${o.codigo} (${o.nome})`).join("; ");
  const lista = itens.map((i) => `${i.codigo} (${i.nome}${cores(i) && `, cor: ${cores(i)}`}): ${i.quantidade} un.`).join("; ");
  return [
    mensagem,
    ...perguntas,
    ...(outras ? [`Opções mostradas: ${outras}`] : []),
    `Lista atual (quantidades finais): ${lista || "vazia"}`,
  ]
    .join("\n")
    .slice(0, MAX_TEXTO_ASSISTENTE);
}

/** Só o que veio depois da última adição ao orçamento, dentro do limite da API e começando pelo usuário. */
function montarHistorico(falas: Fala[]): Mensagem[] {
  const historico = falas
    .slice(falas.findLastIndex((f) => f.papel === "aviso") + 1)
    .flatMap<Mensagem>((f) => {
      if (f.papel === "usuario") return [{ papel: "usuario", texto: f.texto }];
      if (f.papel === "assistente") return [{ papel: "assistente", texto: textoDaResposta(f.resposta) }];
      return [];
    })
    .slice(-MAX_MENSAGENS);
  return historico.slice(historico.findIndex((m) => m.papel === "usuario"));
}

function Balao({ usuario = false, children }: { usuario?: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-sm rounded-lg px-md py-sm type-body-sm wrap-anywhere",
        usuario ? "max-w-[90%] self-end bg-brand whitespace-pre-wrap text-on-brand" : "self-start border border-sky bg-page sm:max-w-[90%] text-primary",
      )}
    >
      <span className="sr-only">{usuario ? "Você:" : "Assistente:"}</span>
      {children}
    </div>
  );
}

function Lista({ titulo, textos }: { titulo: string; textos: string[] }) {
  if (textos.length === 0) return null;
  return (
    <div className="flex flex-col gap-2xs">
      <p className="font-semibold">{titulo}</p>
      <ul className="ml-md flex list-disc flex-col gap-2xs text-secondary">
        {textos.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export function AssistenteOrcamento({
  coresPorSlug,
  imagensPorSlug,
}: {
  coresPorSlug: Record<string, CoresProduto>;
  imagensPorSlug: Record<string, MiniaturaProduto>;
}) {
  const [falas, setFalas] = useState<Fala[]>([]);
  const [texto, setTexto] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [limite, setLimite] = useState(false);
  const conversaRef = useRef<HTMLDivElement>(null);
  const campoRef = useRef<HTMLTextAreaElement>(null);

  const ultimaResposta = falas.findLastIndex((f) => f.papel === "assistente");

  // Mostra o começo da última mensagem; mexe só na rolagem da conversa, nunca na da página.
  useEffect(() => {
    const conversa = conversaRef.current;
    const ultima = conversa?.lastElementChild as HTMLElement | null | undefined;
    if (conversa && ultima) conversa.scrollTop = ultima.offsetTop - 16;
  }, [falas.length, carregando]);

  const focarCampo = () => campoRef.current?.focus({ preventScroll: true });

  const responder = async (conversa: Fala[]) => {
    setCarregando(true);
    setErro("");
    setLimite(false);
    // No envio, e não na resposta: quem foi preencher o formulário enquanto espera não perde o foco.
    focarCampo();
    try {
      const r = await fetch("/api/assistente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensagens: montarHistorico(conversa) }),
      });
      const dados = await r.json();
      if (r.ok) setFalas([...conversa, { papel: "assistente", resposta: dados }]);
      else {
        setErro(dados.erro || ERRO_PADRAO);
        setLimite(!!dados.limite);
      }
    } catch {
      setErro(ERRO_PADRAO);
    } finally {
      setCarregando(false);
    }
  };

  const enviar = (mensagem: string) => {
    if (!mensagem.trim() || carregando) return;
    const conversa: Fala[] = [...falas, { papel: "usuario", texto: mensagem.trim() }];
    setFalas(conversa);
    responder(conversa);
  };

  const enviarCampo = () => {
    if (carregando) return;
    enviar(texto);
    setTexto("");
  };

  const editarItens = (editar: (itens: ItemSugerido[]) => ItemSugerido[]) =>
    setFalas((lista) =>
      lista.map((f, i) =>
        i === ultimaResposta && f.papel === "assistente"
          ? { ...f, resposta: { ...f.resposta, itens: editar(f.resposta.itens) } }
          : f,
      ),
    );

  const adicionarTodos = (itens: ItemSugerido[]) => {
    for (const i of itens) {
      orcamento.adicionar({
        slug: i.slug,
        codigo: i.codigo,
        nome: i.nome,
        ...coresPorSlug[i.slug],
        ...(i.corEstrutura && { corEstrutura: i.corEstrutura }),
        ...(i.corTampo && { corTampo: i.corTampo }),
        quantidade: i.quantidade,
      });
    }
    editarItens(() => []);
    // Logo depois da resposta: uma mensagem que falhou continua no fim, pronta para "Tentar de novo".
    setFalas((lista) =>
      lista.toSpliced(ultimaResposta + 1, 0, {
        papel: "aviso",
        texto: `${plural(itens.length, "item adicionado", "itens adicionados")} ao orçamento.`,
      }),
    );
    focarCampo();
  };

  const novaConversa = () => {
    setFalas([]);
    setErro("");
    focarCampo();
  };

  const itensEditaveis = (itens: ItemSugerido[]) => (
    /* Travado enquanto a IA responde: a próxima resposta traz a lista inteira de novo. */
    <fieldset disabled={carregando} className="flex w-full min-w-0 flex-col gap-sm disabled:opacity-60">
      <legend className="font-semibold">Itens sugeridos</legend>
      <ul className="divide-y divide-sky">
        {itens.map((item) => {
          const imagem = imagensPorSlug[item.slug];
          return (
            <li key={idDoItem(item)} className="flex flex-col gap-sm py-sm">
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
                    {cores(item) && ` · ${cores(item)}`}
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
                  onChange={(quantidade) =>
                    editarItens((lista) => lista.map((i) => (idDoItem(i) === idDoItem(item) ? { ...i, quantidade } : i)))
                  }
                  label={`Quantidade de ${item.nome}`}
                />
                <button
                  type="button"
                  onClick={() => editarItens((lista) => lista.filter((i) => idDoItem(i) !== idDoItem(item)))}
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
        onClick={() => adicionarTodos(itens)}
        className="inline-flex min-h-12 cursor-pointer items-center justify-center self-start rounded-md bg-action px-lg py-sm type-button text-on-action shadow-xs transition-colors hover:bg-action-hover hover:text-on-action-hover"
      >
        Adicionar ao orçamento
      </button>
    </fieldset>
  );

  const opcoesDoCatalogo = (opcoes: OpcaoCatalogo[], titulo: string) => (
    <fieldset disabled={carregando} className="flex w-full min-w-0 flex-col gap-xs disabled:opacity-60">
      <legend className="mb-xs font-semibold">{titulo}</legend>
      {opcoes.map((o) => {
        const imagem = imagensPorSlug[o.slug];
        return (
          <button
            key={o.slug}
            type="button"
            onClick={() => enviar(`Prefiro ${o.nome} (${o.codigo})`)}
            className="flex min-h-11 w-full cursor-pointer items-center gap-sm rounded-md border border-sky bg-page p-xs text-left transition-colors hover:border-brand hover:bg-sky"
          >
            <span className="relative size-14 shrink-0">
              {imagem?.src && (
                <Image src={imagem.src} alt="" fill sizes="56px" className="object-contain p-1 mix-blend-multiply" />
              )}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-medium text-link">{o.nome}</span>
              <span className="text-secondary">COD. {o.codigo}</span>
            </span>
          </button>
        );
      })}
    </fieldset>
  );

  return (
    <section
      aria-labelledby="assistente-titulo"
      className="flex flex-col gap-md rounded-lg border border-sky bg-page p-md sm:p-lg print:hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-xs">
        <h2 id="assistente-titulo" className="font-sans text-xl font-extrabold text-brand-deep">
          Assistente de orçamento
        </h2>
        {falas.length > 0 && (
          <button
            type="button"
            onClick={novaConversa}
            disabled={carregando}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-md px-sm type-body-sm font-medium text-link transition-colors hover:bg-sky-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            Nova conversa
          </button>
        )}
      </div>

      <div
        ref={conversaRef}
        role="log"
        aria-live="polite"
        aria-label="Conversa com o assistente"
        tabIndex={0}
        data-lenis-prevent
        className="relative flex max-h-[min(32rem,70vh)] flex-col gap-sm overflow-y-auto overscroll-auto! rounded-md bg-sky-soft p-sm sm:p-md"
      >
        <Balao>
          <p>
            Olá! Conte o que sua escola precisa mobiliar e para quantas pessoas. Eu indico os produtos do nosso catálogo e tiro dúvidas sobre cores, medidas, entrega e garantia.
          </p>
        </Balao>

        {falas.length === 0 && (
          <ul aria-label="Exemplos de pedido" className="flex flex-col items-start gap-xs">
            {EXEMPLOS.map((exemplo) => (
              <li key={exemplo}>
                <button
                  type="button"
                  onClick={() => enviar(exemplo)}
                  className="min-h-11 cursor-pointer rounded-md border border-sky bg-page px-md py-xs text-left type-body-sm font-medium text-link transition-colors hover:border-brand hover:bg-sky"
                >
                  {exemplo}
                </button>
              </li>
            ))}
          </ul>
        )}

        {falas.map((f, idx) => {
          if (f.papel === "usuario") {
            return (
              <Balao key={idx} usuario>
                <p>{f.texto}</p>
              </Balao>
            );
          }
          if (f.papel === "aviso") {
            return (
              <p key={idx} className="rounded-md bg-sky p-sm type-body-sm font-semibold text-primary">
                {f.texto}
              </p>
            );
          }
          const { mensagem, itens, opcoes, perguntas, naoAtendidos, duvidaWhatsapp } = f.resposta;
          return (
            <Balao key={idx}>
              <p className="whitespace-pre-line">{mensagem}</p>
              {duvidaWhatsapp && (
                <a
                  href={whatsappUrl(`Olá! Vim pelo site. ${duvidaWhatsapp}`) ?? "/contato"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center self-start rounded-md border border-brand bg-page px-md py-xs font-semibold text-link transition-colors hover:bg-sky"
                >
                  Falar no WhatsApp
                </a>
              )}
              {idx === ultimaResposta && itens.length > 0 && itensEditaveis(itens)}
              {idx === ultimaResposta &&
                opcoes.length > 0 &&
                opcoesDoCatalogo(opcoes, itens.length > 0 ? "Outras opções do catálogo" : "Opções do catálogo")}
              <Lista titulo="Precisamos saber" textos={perguntas} />
              <Lista titulo="Não fabricamos" textos={naoAtendidos} />
            </Balao>
          );
        })}

        {carregando && (
          <Balao>
            <p className="text-secondary">Digitando…</p>
          </Balao>
        )}
      </div>

      {erro && (
        <div className="flex flex-wrap items-center justify-between gap-sm rounded-md border border-error bg-page px-md py-sm">
          <p role="alert" className="type-body-sm text-error">
            {erro}
          </p>
          {limite ? (
            <a
              href={whatsappUrl("Olá! Vim pelo site e gostaria de continuar meu orçamento.") ?? "/contato"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-md border border-brand px-md type-body-sm font-semibold text-link transition-colors hover:bg-sky"
            >
              Falar no WhatsApp
            </a>
          ) : (
            <button
              type="button"
              onClick={() => responder(falas)}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-md border border-sky px-md type-body-sm font-semibold text-link transition-colors hover:border-brand hover:bg-sky"
            >
              Tentar de novo
            </button>
          )}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviarCampo();
        }}
        className="flex flex-col gap-xs"
      >
        <label htmlFor="assistente-texto" className="type-body-sm font-medium text-primary">
          Sua mensagem
        </label>
        <div className="flex flex-col gap-sm sm:flex-row sm:items-end">
          <textarea
            ref={campoRef}
            id="assistente-texto"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                enviarCampo();
              }
            }}
            maxLength={MAX_TEXTO_USUARIO}
            rows={2}
            placeholder="Ex.: 3 salas com 30 crianças cada"
            aria-describedby="assistente-aviso"
            className="w-full min-w-0 rounded-md border border-input bg-page p-sm type-body text-primary focus:border-focus"
          />
          <button
            type="submit"
            disabled={carregando || !texto.trim()}
            className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center rounded-md bg-brand px-xl py-sm type-button text-on-brand transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-60"
          >
            Enviar
          </button>
        </div>
        <p id="assistente-aviso" className="type-caption text-secondary">
          As respostas são geradas por IA e podem ter erros: confira os itens. A conversa é processada por um serviço de IA. Não inclua dados pessoais.{" "}
          <Link href="/privacidade" className="text-link underline hover:text-brand">
            Saiba mais
          </Link>
        </p>
      </form>
    </section>
  );
}
