import { coresEstrutura, coresTampo, produtos } from "@/content/products";
import type { SaidaIA } from "./esquema";
import type { ItemSugerido, RespostaAssistente } from "./tipos";

export const calcularQuantidade = (pessoas: number, lugares: number) => Math.ceil(pessoas / lugares);

/** Nome oficial da cor, se o produto tiver essa opção. */
const corValida = (pedida: string | undefined, cores: readonly { slug: string; nome: string }[], slugs: readonly string[]) =>
  cores.find((c) => slugs.includes(c.slug) && c.nome.toLowerCase() === pedida?.trim().toLowerCase())?.nome;

export function montarResposta(saida: SaidaIA): RespostaAssistente {
  const itens = new Map<string, ItemSugerido>();
  const perguntas = [...saida.perguntas];
  const naoAtendidos = [...saida.naoAtendidos];

  for (const i of saida.itens) {
    const p = produtos.find((x) => x.codigo === i.codigo);
    if (!p) {
      naoAtendidos.push(i.codigo);
      continue;
    }
    let quantidade: number | undefined;
    if (i.pessoas && p.lugares) quantidade = calcularQuantidade(i.pessoas, p.lugares);
    else if (!i.pessoas && i.quantidade) quantidade = i.quantidade;
    if (!quantidade) {
      perguntas.push(`Quantas unidades de ${p.nome} (${p.codigo}) você precisa?`);
      continue;
    }
    const corEstrutura = corValida(i.corEstrutura, coresEstrutura, p.coresEstrutura);
    const corTampo = corValida(i.corTampo, coresTampo, p.coresTampo);
    // O mesmo produto em cores diferentes fica em linhas separadas, como no orçamento.
    const id = [p.codigo, corEstrutura, corTampo].join("|");
    const atual = itens.get(id);
    if (atual) {
      atual.quantidade += quantidade;
      if (i.pessoas) atual.pessoas = (atual.pessoas ?? 0) + i.pessoas;
      continue;
    }
    itens.set(id, {
      slug: p.slug,
      codigo: p.codigo,
      nome: p.nome,
      quantidade,
      ...(i.pessoas && { pessoas: i.pessoas }),
      ...(p.lugares && { lugares: p.lugares }),
      ...(i.ambiente && { ambiente: i.ambiente }),
      ...(corEstrutura && { corEstrutura }),
      ...(corTampo && { corTampo }),
    });
  }

  const opcoes = [...new Set(saida.opcoes)]
    .filter((codigo) => ![...itens.values()].some((i) => i.codigo === codigo))
    .flatMap((codigo) => produtos.filter((p) => p.codigo === codigo))
    .map(({ slug, codigo, nome }) => ({ slug, codigo, nome }));

  return {
    mensagem: saida.mensagem,
    itens: [...itens.values()],
    opcoes,
    perguntas: [...new Set(perguntas)],
    naoAtendidos,
    ...(saida.duvidaWhatsapp?.trim() && { duvidaWhatsapp: saida.duvidaWhatsapp.trim() }),
  };
}
