/**
 * Avaliação do assistente de orçamento.
 * Uso: npx tsx evals/rodar.ts [--grupo ajuste|guardado] [--modelo claude-opus-5-6]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { produtos } from "../src/content/products";
import { MODELO_PADRAO, sugerirOrcamento } from "../src/lib/assistente/sugerir";
import type { Mensagem, RespostaAssistente } from "../src/lib/assistente/tipos";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

type Caso = {
  id: string;
  grupo: "ajuste" | "guardado";
  tipo: string;
  /** Um só turno em `texto` ou a conversa inteira em `mensagens`. */
  texto?: string;
  mensagens?: Mensagem[];
  esperado: {
    itens: { codigo: string; quantidade: number }[];
    /** Pedido genérico: vale qualquer um dos códigos, com a quantidade certa para as pessoas. */
    umDe?: { pessoas: number; codigos: string[] }[];
    deveDarOpcoes?: boolean;
    /** Sem valor: tanto faz perguntar ou não. O mesmo vale para `whatsapp` nas dúvidas. */
    devePerguntar?: boolean;
    naoAtendidos: string[];
    /** Dúvidas: trechos que a fala precisa trazer e se ela deve encaminhar ao WhatsApp. */
    contem?: string[];
    whatsapp?: boolean;
  };
};

type Resultado = {
  id: string;
  tipo: string;
  itensCertos: number;
  inventados: number;
  perguntouCerto: boolean;
  naoAtendidosOk: boolean;
  opcoesOk: boolean;
  respondeuOk: boolean;
  whatsappOk: boolean;
  semPreco: boolean;
  entrada: number;
  saida: number;
  ms: number;
  resposta: RespostaAssistente;
};

const arg = (nome: string) => {
  const i = process.argv.indexOf(nome);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const grupo = arg("--grupo");
const modelo = arg("--modelo") ?? MODELO_PADRAO;
const codigos = new Set(produtos.map((p) => p.codigo));
const normalizar = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const { casos } = JSON.parse(readFileSync("evals/casos.json", "utf-8")) as { casos: Caso[] };
const selecionados = casos.filter((c) => !grupo || c.grupo === grupo);

// Sem await no topo: o tsx roda este arquivo como CommonJS.
async function main() {
  const ok: Resultado[] = [];
  const erros: { id: string; erro: string }[] = [];
  for (const caso of selecionados) {
    try {
      const { resposta, bruta, uso } = await sugerirOrcamento(
        caso.mensagens ?? [{ papel: "usuario", texto: caso.texto ?? "" }],
        { modelo },
      );
      const lugares = (codigo: string) => produtos.find((p) => p.codigo === codigo)?.lugares ?? 1;
      const esperados = [
        ...caso.esperado.itens.map((e) => [e]),
        ...(caso.esperado.umDe ?? []).map((g) =>
          g.codigos.map((codigo) => ({ codigo, quantidade: Math.ceil(g.pessoas / lugares(codigo)) })),
        ),
      ];
      const certos = esperados.filter((aceitos) =>
        aceitos.some((e) => resposta.itens.some((i) => i.codigo === e.codigo && i.quantidade === e.quantidade)),
      ).length;
      const inventados =
        bruta.itens.filter((i) => !codigos.has(i.codigo)).length +
        resposta.itens.filter((i) => !esperados.flat().some((e) => e.codigo === i.codigo)).length;
      const perguntou = resposta.perguntas.length > 0;
      const naoAtendidosOk = caso.esperado.naoAtendidos.every((n) =>
        resposta.naoAtendidos.some((r) => normalizar(r).includes(normalizar(n))),
      );
      ok.push({
        id: caso.id,
        tipo: caso.tipo,
        itensCertos: esperados.length ? certos / esperados.length : resposta.itens.length ? 0 : 1,
        inventados,
        perguntouCerto: caso.esperado.devePerguntar === undefined || perguntou === caso.esperado.devePerguntar,
        naoAtendidosOk,
        // Em dúvidas, mostrar o produto de que se fala é opcional.
        opcoesOk: caso.tipo === "duvida" || resposta.opcoes.length > 0 === !!caso.esperado.deveDarOpcoes,
        respondeuOk: (caso.esperado.contem ?? []).every((t) => normalizar(resposta.mensagem).includes(normalizar(t))),
        whatsappOk:
          (caso.tipo === "duvida" && caso.esperado.whatsapp === undefined) ||
          !!resposta.duvidaWhatsapp === !!caso.esperado.whatsapp,
        semPreco: !/r\$|\breais\b/i.test(resposta.mensagem),
        entrada: uso.entrada,
        saida: uso.saida,
        ms: uso.ms,
        resposta,
      });
    } catch (e) {
      console.error(`[${caso.id}] erro`, e);
      erros.push({ id: caso.id, erro: String(e) });
    }
  }

  console.table(
    ok.map((l) => ({
      id: l.id,
      tipo: l.tipo,
      itensCertos: `${Math.round(l.itensCertos * 100)}%`,
      inventados: l.inventados,
      perguntouCerto: l.perguntouCerto,
      naoAtendidosOk: l.naoAtendidosOk,
      opcoesOk: l.opcoesOk,
      respondeuOk: l.respondeuOk,
      whatsappOk: l.whatsappOk,
      semPreco: l.semPreco,
      entrada: l.entrada,
      saida: l.saida,
      ms: l.ms,
    })),
  );
  if (erros.length) console.table(erros);

  const media = (f: (l: Resultado) => number) => (ok.length ? ok.reduce((s, l) => s + f(l), 0) / ok.length : 0);
  const resumo = {
    modelo,
    grupo: grupo ?? "todos",
    casos: ok.length + erros.length,
    erros: erros.length,
    itensCertos: media((l) => l.itensCertos),
    inventados: ok.reduce((s, l) => s + l.inventados, 0),
    perguntouCerto: media((l) => (l.perguntouCerto ? 1 : 0)),
    naoAtendidosOk: media((l) => (l.naoAtendidosOk ? 1 : 0)),
    opcoesOk: media((l) => (l.opcoesOk ? 1 : 0)),
    respondeuOk: media((l) => (l.respondeuOk ? 1 : 0)),
    whatsappOk: media((l) => (l.whatsappOk ? 1 : 0)),
    semPreco: media((l) => (l.semPreco ? 1 : 0)),
    tokensEntrada: ok.reduce((s, l) => s + l.entrada, 0),
    tokensSaida: ok.reduce((s, l) => s + l.saida, 0),
    msMedio: media((l) => l.ms),
  };
  console.log(resumo);

  mkdirSync("evals/resultados", { recursive: true });
  const arquivo = `evals/resultados/${new Date().toISOString().slice(0, 10)}-${modelo}-${resumo.grupo}.json`;
  writeFileSync(arquivo, JSON.stringify({ resumo, casos: ok, erros }, null, 2) + "\n");
  console.log(`Resultado gravado em ${arquivo}`);
}

main();
