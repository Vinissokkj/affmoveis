/**
 * Dados institucionais da AFFMOVEIS.
 *
 * REGRA: nada aqui pode ser inventado. Todo dado que o cliente ainda não forneceu
 * é marcado com `pendente(...)` e exibe o placeholder do Figma até ser confirmado.
 */

/** Dado real ainda não fornecido pelo cliente. */
export type Pendente = { readonly pendente: true; readonly placeholder: string };

export type Dado = string | Pendente;

export const pendente = (placeholder: string): Pendente => ({ pendente: true, placeholder });

export const isPendente = (dado: Dado): dado is Pendente => typeof dado !== "string";

/** Texto para exibição: o valor real ou, se pendente, o placeholder do design. */
export const exibir = (dado: Dado): string => (isPendente(dado) ? dado.placeholder : dado);


/**
 * Dados cadastrais públicos — Receita Federal (consulta via BrasilAPI em 13/11/2026):
 * CNPJ 01.407.676/0001-67, situação ATIVA, início em 1996.
 * Confirmar com o cliente antes de publicar.
 */
export const empresa = {
  nome: "AFFMOVEIS",
  razaoSocial: "AFF Comércio e Indústria de Móveis Ltda",
  nomeFantasiaCadastro: "AFF Móveis Escolares",
  descricao: "Mobiliário escolar e institucional.",
  fundacao: "1986",
  fundacaoData: "1986",
  cidade: "Rio de Janeiro",
  uf: "RJ",
  cnpj: "01.407.676/0001-67" as Dado,
  porte: "Empresa de Pequeno Porte (EPP)",
  endereco: {
    logradouro: "[endereço]",
    bairro: "[bairro]",
    cep: "[CEP]",
  },
  facebook: "https://www.facebook.com/affmoveisescolares/",
  instagram: "@affmoveis",
  /**
   * Catálogo em PDF: coloque o arquivo neste caminho dentro de public/.
   * Enquanto o arquivo não existir, o botão "Baixar catálogo (PDF)" leva a um 404.
   */
  catalogoPdf: "/catalogo/catalogo-affmoveis.pdf",
} as const;

/** Endereço em uma linha. */
export const enderecoCompleto = `${empresa.endereco.logradouro}, ${empresa.endereco.bairro}, ${empresa.cidade}/${empresa.uf}, CEP ${empresa.endereco.cep}`;

export const contato = {
  /** Telefone do cadastro na Receita Federal. */
  telefone: "(21) 2617-1709" as Dado,
  /**
   * E-mail: a variável de ambiente tem prioridade. Sem ela, usa o e-mail publicado pela
   * própria empresa no Instagram (arte "Fale conosco", 2021) — catálogo oficial.
   */
  email: (process.env.NEXT_PUBLIC_EMAIL_COMERCIAL?.trim() || "contato@aff-moveis.com.br") as Dado,
  horario: pendente("[confirmar horário de atendimento]") as Dado,
  /** Só dígitos, com DDI (ex.: 5521999999999). */
  // Sem a variável de ambiente, usa o WhatsApp do Linktree oficial (linktr.ee/affmoveis): (21) 99807-3193.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP?.trim() || "5521998073193") as Dado,
  site: "www.aff-moveis.com.br",
} as const;

export type NavLink = { label: string; href: string };

/** Menu principal (Header, nó 3:23). */
export const navPrincipal: NavLink[] = [
  { label: "Produtos", href: "/produtos" },
  // Sem página própria: abre o catálogo com o grupo de filtro "Ambiente" em foco.
  { label: "Ambientes", href: "/produtos#filtro-ambiente" },
  { label: "Órgãos Públicos", href: "/orgaos-publicos" },
  { label: "Qualidade", href: "/qualidade" },
  { label: "Sobre", href: "/sobre" },
  { label: "FAQ", href: "/faq" },
  { label: "Contato", href: "/contato" },
];

export type FooterItem = { label: string; href?: string };
export type FooterColumn = { titulo: string; itens: FooterItem[] };

/** Colunas do rodapé (Footer, nó 3:39). */
export const rodape: FooterColumn[] = [
  {
    titulo: empresa.nome,
    itens: [{ label: empresa.descricao }, { label: `Fabricação própria desde ${empresa.fundacao}.` }],
  },
  {
    titulo: "Produtos",
    itens: [
      // Linhas do catálogo real da empresa (o Figma tinha rótulos de exemplo: "Móveis de aço", "Gôndolas e comercial"…).
      { label: "Linha infantil", href: "/produtos?faixa=educacao-infantil" },
      { label: "Conjuntos escolares", href: "/produtos?categoria=conjunto-escolar" },
      { label: "Cadeiras universitárias", href: "/produtos?categoria=cadeira-universitaria" },
      { label: "Refeitório", href: "/produtos?categoria=refeitorio" },
      { label: "Linha escritório", href: "/produtos?categoria=escritorio" },
    ],
  },
  {
    titulo: "Órgãos públicos",
    itens: [
      { label: "Documentos para licitação", href: "/orgaos-publicos#documentos" },
      { label: "Atas de registro de preços", href: "/orgaos-publicos#atas" },
      { label: "Como comprar de nós", href: "/orgaos-publicos#como-comprar" },
      { label: "Perguntas frequentes", href: "/faq" },
    ],
  },
  {
    titulo: "Contato",
    itens: [
      { label: `${empresa.cidade} – ${empresa.uf}` },
      { label: `${exibir(contato.telefone)} · ${exibir(contato.email)}` },
      { label: empresa.instagram },
    ],
  },
];
