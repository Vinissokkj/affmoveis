"use client";

import { useSyncExternalStore } from "react";

/**
 * Carrinho de orçamento — estado global do navegador, salvo em localStorage.
 *
 * É uma "store" externa lida com useSyncExternalStore (em vez de um Context com useEffect):
 * no servidor e na hidratação a lista começa vazia, sem erro de hidratação; depois
 * o React passa a usar o que está salvo. Abas abertas ao mesmo tempo ficam sincronizadas
 * pelo evento "storage". Nenhum dado pessoal do formulário é salvo aqui.
 */

export type ItemOrcamento = {
  /** slug + cores: o mesmo produto com cores diferentes vira outra linha. */
  id: string;
  slug: string;
  codigo: string;
  nome: string;
  /** Nome da cor (ex.: "Azul"); vazio quando o produto não tem a opção. */
  corEstrutura?: string;
  corTampo?: string;
  quantidade: number;
};

export type NovoItem = Omit<ItemOrcamento, "id">;

const CHAVE = "affmoveis:orcamento:v1";
const VAZIO: ItemOrcamento[] = [];
const QTD_MAX = 99999;
const semAssinatura = () => () => {};

let cache: ItemOrcamento[] | null = null;
const ouvintes = new Set<() => void>();

function ehStringPreenchida(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function ehCorOpcional(v: unknown): v is string | undefined {
  return v === undefined || typeof v === "string";
}

export function validarListaOrcamento(raw: unknown): ItemOrcamento[] {
  if (!Array.isArray(raw)) return [];
  const validos: ItemOrcamento[] = [];
  for (const entrada of raw) {
    if (!entrada || typeof entrada !== "object") continue;
    const i = entrada as Record<string, unknown>;
    if (
      !ehStringPreenchida(i.id) ||
      !ehStringPreenchida(i.slug) ||
      !ehStringPreenchida(i.codigo) ||
      !ehStringPreenchida(i.nome) ||
      !ehCorOpcional(i.corEstrutura) ||
      !ehCorOpcional(i.corTampo) ||
      typeof i.quantidade !== "number" ||
      !Number.isFinite(i.quantidade) ||
      i.quantidade <= 0
    ) {
      continue;
    }
    validos.push({
      id: i.id,
      slug: i.slug,
      codigo: i.codigo,
      nome: i.nome,
      corEstrutura: i.corEstrutura,
      corTampo: i.corTampo,
      quantidade: Math.min(QTD_MAX, Math.max(1, Math.round(i.quantidade))),
    });
  }
  return validos;
}

function ler(): ItemOrcamento[] {
  if (cache) return cache;
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    const parsed: unknown = bruto ? JSON.parse(bruto) : [];
    cache = validarListaOrcamento(parsed);
  } catch {
    cache = [];
  }
  return cache;
}

function gravar(lista: ItemOrcamento[]) {
  cache = lista;
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(lista));
  } catch {
    // Armazenamento indisponível (modo privado/cheio): mantém só em memória.
  }
  ouvintes.forEach((cb) => cb());
}

function assinar(cb: () => void) {
  ouvintes.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CHAVE) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    ouvintes.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export const idDoItem = (i: Pick<NovoItem, "slug" | "corEstrutura" | "corTampo">) =>
  [i.slug, i.corEstrutura ?? "", i.corTampo ?? ""].join("|");

const limitar = (q: number) => Math.min(QTD_MAX, Math.max(1, Math.round(q)));

export const orcamento = {
  adicionar(item: NovoItem) {
    const id = idDoItem(item);
    const lista = ler();
    const existente = lista.find((i) => i.id === id);
    gravar(
      existente
        ? lista.map((i) => (i.id === id ? { ...i, quantidade: limitar(i.quantidade + item.quantidade) } : i))
        : [...lista, { ...item, id, quantidade: limitar(item.quantidade) }],
    );
  },
  atualizarQuantidade(id: string, quantidade: number) {
    gravar(ler().map((i) => (i.id === id ? { ...i, quantidade: limitar(quantidade) } : i)));
  },
  remover(id: string) {
    gravar(ler().filter((i) => i.id !== id));
  },
  limpar() {
    gravar([]);
  },
};

/** Itens do orçamento (vazio no servidor e na hidratação). */
export function useItensOrcamento(): ItemOrcamento[] {
  return useSyncExternalStore(assinar, ler, () => VAZIO);
}

export const totalUnidades = (itens: ItemOrcamento[]) => itens.reduce((s, i) => s + i.quantidade, 0);

/** "Estrutura azul · tampo cinza claro" ou só "Cinza" (Figma 8:45 / 8:65). */
export function descreverCores(i: Pick<ItemOrcamento, "corEstrutura" | "corTampo">): string {
  if (i.corEstrutura && i.corTampo) {
    return `Estrutura ${i.corEstrutura.toLowerCase()} · tampo ${i.corTampo.toLowerCase()}`;
  }
  return i.corEstrutura || i.corTampo || "—";
}

export const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

/* ------------------------------------------------------------------ */
/* Último orçamento enviado (para a tela de confirmação)               */
/* ------------------------------------------------------------------ */

export type EnvioOrcamento = {
  numero: string;
  /** ISO 8601 */
  data: string;
  canal: "whatsapp" | "email";
  itens: (Pick<ItemOrcamento, "codigo" | "nome" | "corEstrutura" | "corTampo" | "quantidade"> & {
    slug?: string;
  })[];
};

const CHAVE_ENVIO = "affmoveis:orcamento:ultimo-envio";
/** Link para reabrir o WhatsApp/e-mail; fica só nesta aba (sessionStorage) porque contém dados pessoais. */
const CHAVE_REENVIO = "affmoveis:orcamento:reenvio";

let cacheEnvio: { bruto: string | null; valor: EnvioOrcamento | null } = { bruto: null, valor: null };

export function validarEnvioOrcamento(raw: unknown): EnvioOrcamento | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  if (
    !ehStringPreenchida(o.numero) ||
    !ehStringPreenchida(o.data) ||
    Number.isNaN(Date.parse(o.data)) ||
    (o.canal !== "whatsapp" && o.canal !== "email") ||
    !Array.isArray(o.itens)
  ) {
    return null;
  }

  const itens: EnvioOrcamento["itens"] = [];
  for (const entrada of o.itens) {
    if (!entrada || typeof entrada !== "object") continue;
    const item = entrada as Record<string, unknown>;
    if (
      !ehStringPreenchida(item.codigo) ||
      !ehStringPreenchida(item.nome) ||
      (item.slug !== undefined && !ehStringPreenchida(item.slug)) ||
      !ehCorOpcional(item.corEstrutura) ||
      !ehCorOpcional(item.corTampo) ||
      typeof item.quantidade !== "number" ||
      !Number.isFinite(item.quantidade) ||
      item.quantidade <= 0
    ) {
      continue;
    }
    itens.push({
      slug: item.slug,
      codigo: item.codigo,
      nome: item.nome,
      corEstrutura: item.corEstrutura,
      corTampo: item.corTampo,
      quantidade: Math.min(QTD_MAX, Math.max(1, Math.round(item.quantidade))),
    });
  }

  if (itens.length === 0) return null;

  return {
    numero: o.numero,
    data: o.data,
    canal: o.canal,
    itens,
  };
}

function lerEnvio(): EnvioOrcamento | null {
  let bruto: string | null = null;
  try {
    bruto = window.localStorage.getItem(CHAVE_ENVIO);
  } catch {
    return null;
  }
  if (bruto !== cacheEnvio.bruto) {
    let valor: EnvioOrcamento | null = null;
    try {
      valor = bruto ? validarEnvioOrcamento(JSON.parse(bruto)) : null;
    } catch {
      valor = null;
    }
    cacheEnvio = { bruto, valor };
  }
  return cacheEnvio.valor;
}

export function salvarEnvio(envio: EnvioOrcamento, reenvioUrl: string) {
  try {
    window.localStorage.setItem(CHAVE_ENVIO, JSON.stringify(envio));
    window.sessionStorage.setItem(CHAVE_REENVIO, reenvioUrl);
  } catch {
    // ignora: a confirmação mostra o estado vazio
  }
}

export function lerReenvio(): string | null {
  try {
    const valor = window.sessionStorage.getItem(CHAVE_REENVIO);
    return valor && (valor.startsWith("https://wa.me/") || valor.startsWith("mailto:")) ? valor : null;
  } catch {
    return null;
  }
}

/** undefined = ainda hidratando; null = nenhum envio salvo. */
export function useUltimoEnvio(): EnvioOrcamento | null | undefined {
  return useSyncExternalStore(
    semAssinatura,
    lerEnvio,
    () => undefined,
  );
}

/** Número do orçamento: AFF-AAAAMMDD-XXXX (data + 4 caracteres aleatórios). */
export function gerarNumero(data = new Date()): string {
  const d = `${data.getFullYear()}${String(data.getMonth() + 1).padStart(2, "0")}${String(data.getDate()).padStart(2, "0")}`;
  const alfabeto = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const sufixo = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => alfabeto[b % alfabeto.length]).join("");
  return `AFF-${d}-${sufixo}`;
}
