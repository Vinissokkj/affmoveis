import { produtos } from "@/content/products";
import type { SaidaIA } from "./esquema";
import type { ItemSugerido, RespostaAssistente } from "./tipos";

export const calcularQuantidade = (pessoas: number, lugares: number) => Math.ceil(pessoas / lugares);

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
    const atual = itens.get(p.codigo);
    if (atual) {
      atual.quantidade += quantidade;
      if (i.pessoas) atual.pessoas = (atual.pessoas ?? 0) + i.pessoas;
      continue;
    }
    itens.set(p.codigo, {
      slug: p.slug,
      codigo: p.codigo,
      nome: p.nome,
      quantidade,
      ...(i.pessoas && { pessoas: i.pessoas }),
      ...(p.lugares && { lugares: p.lugares }),
      ...(i.ambiente && { ambiente: i.ambiente }),
    });
  }

  const opcoes = [...new Set(saida.opcoes)]
    .filter((codigo) => !itens.has(codigo))
    .flatMap((codigo) => produtos.filter((p) => p.codigo === codigo))
    .map(({ slug, codigo, nome }) => ({ slug, codigo, nome }));

  return { mensagem: saida.mensagem, itens: [...itens.values()], opcoes, perguntas: [...new Set(perguntas)], naoAtendidos };
}
