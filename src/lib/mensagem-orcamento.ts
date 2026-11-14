import { descreverCores, plural, totalUnidades, type ItemOrcamento } from "@/lib/orcamento";
import { tiposCliente, type DadosCliente } from "@/lib/validacao";

/**
 * Texto do pedido de orçamento enviado por WhatsApp ou e-mail.
 * `negrito` usa *texto* (formatação do WhatsApp); no e-mail fica texto puro.
 */
export function montarMensagem(
  numero: string,
  itens: ItemOrcamento[],
  d: DadosCliente,
  { negrito = true }: { negrito?: boolean } = {},
): string {
  const b = (t: string) => (negrito ? `*${t}*` : t);
  const tipo = tiposCliente.find((t) => t.valor === d.tipo)?.rotulo ?? d.tipo;

  const linhasItens = itens.map(
    (i, n) => `${n + 1}. COD. ${i.codigo} — ${i.nome}\n   Cor: ${descreverCores(i)}\n   Quantidade: ${i.quantidade} un.`,
  );

  return [
    b(`Solicitação de orçamento nº ${numero}`),
    "",
    b("Itens"),
    ...linhasItens,
    "",
    `Total: ${plural(itens.length, "item", "itens")} · ${plural(totalUnidades(itens), "unidade", "unidades")}`,
    "",
    b("Dados do solicitante"),
    `Tipo de cliente: ${tipo}`,
    `Nome e cargo: ${d.nome.trim()}`,
    `Órgão ou razão social: ${d.orgao.trim()}`,
    `CNPJ: ${d.cnpj}`,
    `Cidade/UF: ${d.cidade.trim()}`,
    `E-mail: ${d.email.trim()}`,
    `Telefone/WhatsApp: ${d.telefone}`,
    ...(d.ata.trim() ? [`Nº da ata ou edital: ${d.ata.trim()}`] : []),
    "",
    "Consentimento LGPD: o solicitante concordou com o uso dos dados para contato sobre este orçamento.",
  ].join("\n");
}

export function mailtoUrl(email: string, assunto: string, corpo: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
}
