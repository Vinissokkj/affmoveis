import { descreverCores, plural, totalUnidades, type ItemOrcamento } from "@/lib/orcamento";
import type { DadosCliente } from "@/lib/validacao";

/** Texto do pedido de orçamento enviado por WhatsApp (*texto* é o negrito do WhatsApp). */
export function montarMensagem(numero: string, itens: ItemOrcamento[], d: DadosCliente): string {
  const linhasItens = itens.map(
    (i, n) => `${n + 1}. COD. ${i.codigo} — ${i.nome}\n   Cor: ${descreverCores(i)}\n   Quantidade: ${i.quantidade} un.`,
  );

  return [
    `*Solicitação de orçamento nº ${numero}*`,
    "",
    "*Itens*",
    ...linhasItens,
    "",
    `Total: ${plural(itens.length, "item", "itens")} · ${plural(totalUnidades(itens), "unidade", "unidades")}`,
    "",
    "*Dados para contato*",
    ...(d.empresa.trim() ? [`Empresa: ${d.empresa.trim()}`] : []),
    `Nome: ${d.nome.trim()}`,
    `Segmento: ${d.segmento}`,
    `Telefone: ${d.telefone}`,
    `E-mail: ${d.email.trim()}`,
    ...(d.mensagem.trim() ? [`Mensagem: ${d.mensagem.trim()}`] : []),
    "",
    "Consentimento LGPD: o solicitante concordou com o uso dos dados para contato sobre este orçamento.",
  ].join("\n");
}
