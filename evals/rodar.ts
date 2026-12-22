/**
 * Avaliação do assistente de orçamento.
 * Uso: npx tsx evals/rodar.ts [--grupo ajuste|guardado] [--modelo claude-opus-5-6]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { produtos } from "../src/content/products";
import { MODELO_PADRAO, sugerirOrcamento } from "../src/lib/assistente/sugerir";
import type { RespostaAssistente } from "../src/lib/assistente/tipos";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

type Caso = {
  id: string;
  grupo: "ajuste" | "guardado";
  tipo: string;
  texto: string;
  esperado: { itens: { codigo: string; quantidade: number }[]; devePerguntar: boolean; naoAtendidos: string[] };
};

type Resultado = {
  id: string;
  tipo: string;
  itensCertos: number;
  inventados: number;
  perguntouCerto: boolean;
  naoAtendidosOk: boolean;
  entrada: number;
  saida: number;
  custo: number;
  ms: number;
  resposta: RespostaAssistente;
};

/** US$ por milhão de tokens (entrada, saída). Conferir preços na página da Anthropic. */
const PRECOS: Record<string, { entrada: number; saida: number }> = {
  "claude-haiku-5-5": { entrada: 1, saida: 5 },
  "claude-opus-5-6": { entrada: 5, saida: 25 },
};

const arg = (nome: string) => {
  const i = process.argv.indexOf(nome);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const grupo = arg("--grupo");
const modelo = arg("--modelo") ?? MODELO_PADRAO;
const preco = PRECOS[modelo] ?? { entrada: 0, saida: 0 };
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
      const { resposta, bruta, uso } = await sugerirOrcamento(caso.texto, { modelo });
      const esperados = caso.esperado.itens;
      const certos = esperados.filter((e) =>
        resposta.itens.some((i) => i.codigo === e.codigo && i.quantidade === e.quantidade),
      ).length;
      const inventados =
        bruta.itens.filter((i) => !codigos.has(i.codigo)).length +
        resposta.itens.filter((i) => !esperados.some((e) => e.codigo === i.codigo)).length;
      const perguntou = resposta.perguntas.length > 0;
      const naoAtendidosOk = caso.esperado.naoAtendidos.every((n) =>
        resposta.naoAtendidos.some((r) => normalizar(r).includes(normalizar(n))),
      );
      const custo = (uso.entrada * preco.entrada + uso.saida * preco.saida) / 1e6;
      ok.push({
        id: caso.id,
        tipo: caso.tipo,
        itensCertos: esperados.length ? certos / esperados.length : resposta.itens.length ? 0 : 1,
        inventados,
        perguntouCerto: perguntou === caso.esperado.devePerguntar,
        naoAtendidosOk,
        entrada: uso.entrada,
        saida: uso.saida,
        custo,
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
      entrada: l.entrada,
      saida: l.saida,
      custo: l.custo.toFixed(5),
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
    tokensEntrada: ok.reduce((s, l) => s + l.entrada, 0),
    tokensSaida: ok.reduce((s, l) => s + l.saida, 0),
    custoUsd: ok.reduce((s, l) => s + l.custo, 0),
    msMedio: media((l) => l.ms),
  };
  console.log(resumo);

  mkdirSync("evals/resultados", { recursive: true });
  const arquivo = `evals/resultados/${new Date().toISOString().slice(0, 10)}-${modelo}.json`;
  writeFileSync(arquivo, JSON.stringify({ resumo, casos: ok, erros }, null, 2) + "\n");
  console.log(`Resultado gravado em ${arquivo}`);
}

main();
