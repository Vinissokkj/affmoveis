import { resumoDescritivo } from "@/content/descritivos";
import { faq, qualidade, sobre } from "@/content/institucional";
import { alturasDoProduto, coresEstrutura, coresResina, coresTampo, produtos } from "@/content/products";
import { contato, empresa, exibir } from "@/content/site";
import { semPlaceholders } from "@/lib/seo";

const nomes = (cores: readonly { slug: string; nome: string }[], slugs: readonly string[]) =>
  cores.filter((c) => slugs.includes(c.slug)).map((c) => c.nome).join(", ");

/** Um bloco por produto, com o que a página dele mostra. */
export const catalogo = produtos
  .map((p) => {
    const alturas = alturasDoProduto(p).map((t) => `${t.nome} ${t.assento} / ${t.tampo}`).join("; ");
    const linhas = [
      `${p.codigo} | ${p.nome} | linha: ${p.linha} | ambientes: ${p.ambientes.join(", ") || "-"} | faixas: ${p.faixas.join(", ") || "-"} | lugares: ${p.lugares ?? "não se aplica"}`,
      `cor da estrutura: ${nomes(coresEstrutura, p.coresEstrutura)}`,
      p.coresTampo.length > 0 && `cor do tampo (fórmica): ${nomes(coresTampo, p.coresTampo)}`,
      p.coresResina.length > 0 && `cor da resina: ${nomes(coresResina, p.coresResina)}`,
      alturas && `alturas (assento ao chão / tampo ao chão): ${alturas}`,
      resumoDescritivo(p.codigo) && `descritivo: ${resumoDescritivo(p.codigo)}`,
    ];
    return linhas.filter(Boolean).join("\n  ");
  })
  .join("\n");

const { tamanhos, sustentabilidade, garantia } = qualidade;

/** Textos das páginas Sobre, Qualidade, FAQ e Contato. */
export const informacoes = [
  ...sobre.historia,
  ...sobre.oQueFazemos.itens.map((i) => `${i.titulo}: ${i.texto}`),
  ...sustentabilidade.itens.map((i) => `${i.titulo}: ${i.texto}`),
  `Tamanhos por idade: ${tamanhos.colunas.map((c, i) => `${c}, ${tamanhos.idades[i]}`).join("; ")}.`,
  garantia.texto,
  `Telefones (ligação): ${contato.telefones.join(", ")}. ${contato.whatsapps.map((w) => `${w.nome}: ${w.numero}`).join("; ")}. E-mail: ${exibir(contato.email)}. Instagram: ${empresa.instagram}. Atendimento: ${exibir(contato.horario)}. CNPJ: ${exibir(empresa.cnpj)}.`,
  "Catálogo em PDF: na aba Downloads de cada produto e no rodapé do site. O descritivo técnico completo, para edital, fica na página dos produtos que têm descritivo.",
  ...faq.grupos.flatMap((g) => g.perguntas.map((p) => `P: ${p.pergunta} R: ${semPlaceholders(p.resposta.join(" "))}`)),
].join("\n");
