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


/** Dados cadastrais e de contato da empresa. */
export const empresa = {
  nome: "AFFMOVEIS",
  razaoSocial: "AFF Comércio e Indústria de Móveis Ltda",
  nomeFantasiaCadastro: "AFF Móveis Escolares",
  descricao: "Mobiliário escolar e institucional.",
  fundacao: "1986",
  cnpj: "01.407.676/0001-67" as Dado,
  facebook: "https://www.facebook.com/affmoveisescolares/",
  instagram: "@affmoveis",
  /**
   * Catálogo oficial em PDF, servido de public/catalogo/ (arquivo já existe).
   */
  catalogoPdf: "/catalogo/catalogo-affmoveis.pdf",
} as const;

export const contato = {
  /** Telefone do cadastro na Receita Federal. */
  telefone: "(21) 2617-1709" as Dado,
  /** Todos os telefones; os dois celulares foram informados pelo cliente em 26/11/2026. */
  telefones: ["(21) 2617-1709", "(21) 99807-3194", "(21) 97130-1751"],
  /**
   * E-mail: a variável de ambiente tem prioridade. Sem ela, usa o e-mail comercial
   * informado pelo cliente.
   */
  email: (process.env.NEXT_PUBLIC_EMAIL_COMERCIAL?.trim() || "affmoveiscomercial@gmail.com") as Dado,
  horario: "Segunda à quinta, das 07:00 às 17:00; sexta, das 07:00 às 16:00" as Dado,
  /** Só dígitos, com DDI (ex.: 5521999999999). */
  // Sem a variável de ambiente, usa o WhatsApp do Linktree oficial (linktr.ee/affmoveis): (21) 99807-3193.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP?.trim() || "5521998073193") as Dado,
  /** Números exibidos como WhatsApp; o fixo foi informado pelo cliente em 29/12/2026. */
  whatsapps: ["(21) 99807-3193", "(21) 2617-1709"],
  site: "affmoveis.center",
} as const;

/** Link tel: internacional, só dígitos (ex.: tel:+5521998073194). */
export const telHref = (telefone: string) => `tel:+55${telefone.replace(/\D/g, "")}`;

export type NavLink = { label: string; href: string };

/** Menu principal (Header): enxuto, focado em catálogo e contato. */
export const navPrincipal: NavLink[] = [
  { label: "Produtos", href: "/produtos" },
  { label: "Contato", href: "/contato" },
];

/** Redes sociais oficiais (rodapé). */
export const redesSociais = [
  { nome: "Instagram", href: `https://www.instagram.com/${empresa.instagram.slice(1)}/` },
  { nome: "Facebook", href: empresa.facebook },
] as const;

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
      { label: "Destaques", href: "/produtos/destaques" },
      { label: "Linha infantil", href: "/produtos?faixa=educacao-infantil" },
      { label: "Conjuntos escolares", href: "/produtos?categoria=conjunto-escolar" },
      { label: "Cadeiras universitárias", href: "/produtos?categoria=cadeira-universitaria" },
      { label: "Refeitório", href: "/produtos?categoria=refeitorio" },
      { label: "Linha escritório", href: "/produtos?categoria=escritorio" },
      { label: "Catálogo completo (PDF)", href: empresa.catalogoPdf },
    ],
  },
  {
    titulo: "Institucional",
    itens: [
      { label: "Qualidade", href: "/qualidade" },
      { label: "Sobre a AFFMOVEIS", href: "/sobre" },
      { label: "Perguntas frequentes (FAQ)", href: "/faq" },
    ],
  },
  {
    titulo: "Contato",
    itens: [
      ...contato.whatsapps.map((n) => ({ label: `WhatsApp: ${n}` })),
      ...contato.telefones
        .filter((n) => !contato.whatsapps.some((w) => w === n))
        .map((n) => ({ label: `Telefone: ${n}` })),
      { label: exibir(contato.email) },
      { label: empresa.instagram },
    ],
  },
];
