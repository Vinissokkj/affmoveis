/**
 * Descritivos técnicos por produto (texto da cliente, usado em licitações).
 *
 * Cada produto tem UM descritivo base (escrito no menor tamanho) com marcadores para o que varia:
 *   {TAMANHO}          nome do tamanho em maiúsculas (MATERNAL, INFANTIL, JUVENIL…)
 *   {ALTURA_TAMPO}     altura do tampo ao chão (ex.: "46 cm")
 *   {ALTURA_ASSENTO}   altura do assento ao chão (ex.: "26 cm")
 * As alturas vêm da tabela única TAMANHOS (a mesma da página Qualidade).
 *
 * Para adicionar outro produto: acrescente uma entrada em `descritivos` com a chave igual ao código do
 * produto (ex.: "AFF 11"), a lista `tamanhos` disponível e o texto base com os marcadores.
 */
import { qualidade } from "./institucional";

export type TamanhoSlug = "maternal" | "infantil" | "juvenil" | "adulto";

export type TamanhoInfo = { slug: TamanhoSlug; nome: string; assento: string; tampo: string };

/** Tabela única de alturas por tamanho (fonte: qualidade.tamanhos, conforme o catálogo da empresa). */
export const TAMANHOS: TamanhoInfo[] = qualidade.tamanhos.colunas.map((nome, i) => ({
  slug: nome.toLowerCase() as TamanhoSlug,
  nome,
  assento: qualidade.tamanhos.cadeira[i],
  tampo: qualidade.tamanhos.mesa[i],
}));

/**
 * `texto` é o descritivo completo (o que o botão "Copiar" entrega, usado em licitação).
 * `resumo` é a versão curta exibida no site; sem `resumo` a seção não aparece no resumo.
 * `tituloResumo` troca o título no resumo (une seções idênticas, ex.: "PONTEIRAS").
 */
export type SecaoDescritivo = { titulo: string; texto: string; resumo?: string; tituloResumo?: string };

export type DescritivoBase = {
  /** Tamanhos em que o produto é vendido; o primeiro é o padrão. */
  tamanhos: TamanhoSlug[];
  /** Linha de abertura do descritivo (pode ter marcadores). */
  titulo: string;
  secoes: SecaoDescritivo[];
};

export type DescritivoGerado = {
  tamanho: TamanhoInfo;
  titulo: string;
  /** Seções completas. */
  secoes: SecaoDescritivo[];
  /** Seções do resumo (só as que têm `resumo`). */
  resumo: { titulo: string; texto: string }[];
  /** Texto corrido COMPLETO para copiar (ex.: edital de licitação). */
  textoPlano: string;
};

// Trechos da cadeira e das sapatas repetidos em AFF 05, AFF 06 e AFF 04 (texto da cliente).
const CADEIRA: Pick<SecaoDescritivo, "texto" | "resumo"> = {
  texto:
    "Com assento e encosto em resina plástica virgem, fabricados pelo processo de injeção termoplástica, sem nenhuma furação, fixados por meio de parafusos autoatarraxantes invisíveis, com marca do fabricante em alto-relevo. Sem nenhum buraco que permita possíveis acidentes com os alunos. Medida do assento ao chão: {ALTURA_ASSENTO}.",
  resumo:
    "Assento e encosto em resina virgem injetada, sem furação e sem risco de acidente. Parafusos autoatarraxantes invisíveis, marca em alto-relevo, assento a {ALTURA_ASSENTO} do chão.",
};
const ASSENTO: Pick<SecaoDescritivo, "texto" | "resumo"> = {
  texto:
    "Em resina plástica, fabricado pelo processo de injeção, fixado por meio de parafusos autoatarraxantes invisíveis. Assento medindo 400 mm x 400 mm, anatômico, aumentando o conforto e a saúde em relação à circulação sanguínea do aluno.",
  resumo: "Anatômico, de 400 mm x 400 mm, em resina injetada, preso com parafusos autoatarraxantes invisíveis.",
};
const ENCOSTO: Pick<SecaoDescritivo, "texto" | "resumo"> = {
  texto:
    "Com curvatura ergonômica medindo 420 mm x 240 mm, espessura mínima de 8 mm, com duas cavidades revestindo a estrutura, fixado por meio de encaixe na pressão e rebites POP invisíveis, sem parafusos e ponteiras, para que o aluno não remova, aumentando a segurança e a vida útil do móvel.",
  resumo:
    "Encosto ergonômico de 420 mm x 240 mm (espessura mínima de 8 mm), com duas cavidades, preso com encaixe na pressão e rebites POP invisíveis: sem parafusos e ponteiras pro aluno soltar.",
};
const ESTRUTURA_CADEIRA: Pick<SecaoDescritivo, "texto" | "resumo"> = {
  texto:
    "Base do assento e interligação ao encosto em tubo quadrado 20 mm x 20 mm com curvatura ergonômica para acomodação, e duas barras horizontais para sustentação sob o assento em tubo 20 mm x 20 mm. Modelo de cadeira de 4 pés com ângulo que permite o empilhamento (mínimo de 10 cadeiras), em tubo de aço quadrado 20 x 20. A estrutura fica pelo lado externo do assento.",
  resumo:
    "Empilha fácil: mínimo de 10 cadeiras. Tubo quadrado 20 mm x 20 mm, 4 pés, duas barras horizontais sob o assento e estrutura pelo lado externo do assento.",
};
const SAPATAS: Pick<SecaoDescritivo, "texto" | "resumo"> = {
  texto:
    "Antiderrapantes e também com a função de proteção da pintura, em formato quadrado, medindo 10 cm de altura por 2 cm de largura por 2 cm de comprimento, fabricadas em polipropileno injetado na mesma cor do assento e encosto (a função da ponteira é evitar a oxidação em contato com a água, também permitindo o empilhamento).",
  resumo:
    "Antiderrapantes e quadradas, de 10 cm de altura por 2 cm x 2 cm, em polipropileno injetado na cor do assento e encosto. Protegem a pintura e permitem empilhar.",
};

const descritivos: Record<string, DescritivoBase> = {
  "AFF 08": {
    tamanhos: ["maternal", "infantil", "juvenil"],
    titulo: "CONJUNTO COLETIVO CIRANDINHA FORMADO POR SEIS MESAS, SEIS CADEIRAS E UMA MESA CENTRAL – TAMANHO {TAMANHO}",
    secoes: [
      {
        titulo: "TAMPO DA MESA",
        texto:
          "Injetado em resina termoplástica ABS, medindo 600 mm x 380 mm x 230 mm, fixado à estrutura através de 05 parafusos autoatarraxantes para melhor fixação, borda do tampo medindo 30 mm, altura do tampo ao chão {ALTURA_TAMPO}, com porta-lápis na posição horizontal com capacidade para 5 lápis/caneta/borracha e borda em alto-relevo em toda sua lateral com a função de impedir que caia o material didático.",
        resumo:
          "ABS injetado de 600 mm x 380 mm x 230 mm, borda de 30 mm e {ALTURA_TAMPO} do tampo ao chão. Preso com 05 parafusos autoatarraxantes, tem porta-lápis horizontal para 5 lápis/caneta/borracha e borda em alto-relevo que segura o material.",
      },
      {
        titulo: "SOB TAMPO",
        texto: "Injetado em resina termoplástica ABS na cor cinza, em formato trapézio.",
        resumo: "ABS injetado cinza, em formato trapézio.",
      },
      {
        titulo: "SUPORTE PARA MOCHILA",
        texto:
          "Injetado em polipropileno em forma de gancho, na mesma cor do tampo, com pontas em formato arredondado para proteção do aluno, suportando 15 kg.",
        resumo: "Gancho de polipropileno injetado na cor do tampo, com pontas arredondadas. Suporta 15 kg.",
      },
      {
        titulo: "ESTRUTURA DA MESA",
        texto:
          "Formada por dois tubos 20 x 20 mm com parede de 1,6 mm, ligando o tampo aos pés em um único tubo sem soldas. Reforço do tampo composto de um tubo 20 x 20 circulando e sustentando o tampo. Mesa empilhável, facilitando a arrumação.",
        resumo:
          "Empilha fácil: dois tubos 20 x 20 mm (parede de 1,6 mm) vão do tampo aos pés, sem soldas. Reforço do tampo em tubo 20 x 20.",
      },
      {
        titulo: "PONTEIRA",
        texto:
          "Injetada em polipropileno na mesma cor do assento, encosto e tampo, medindo 10 cm de altura com 2,0 x 2,0 cm de largura x comprimento, com função de proteção da pintura para não enferrujar em contato com a água e niveladora ao chão.",
        resumo:
          "Polipropileno injetado na cor do assento, encosto e tampo, com 10 cm de altura e 2,0 x 2,0 cm. Protege a pintura contra ferrugem e nivela ao chão.",
      },
      {
        titulo: "CADEIRA EM RESINA",
        texto: "Medindo {ALTURA_ASSENTO} de altura do assento ao chão.",
        resumo: "Assento a {ALTURA_ASSENTO} do chão.",
      },
      {
        titulo: "ASSENTO",
        texto:
          "Em resina plástica injetada em polipropileno. Anatômico, medindo aproximadamente 32 cm x 33 cm, com espessura mínima de 4 mm, com abas laterais ao seu redor medindo 3 cm, com superfície brilhosa e fixado por meio de 04 parafusos autoatarraxantes.",
        resumo:
          "Polipropileno injetado, anatômico, de aprox. 32 cm x 33 cm e espessura mínima de 4 mm. Abas laterais de 3 cm, superfície brilhosa e 04 parafusos autoatarraxantes.",
      },
      {
        titulo: "ENCOSTO",
        texto:
          "Com curvatura ergonômica medindo aprox. 32 cm x 16 cm, com espessura mínima de 4 mm, composto por duas cavidades cobrindo a estrutura metálica, fixado à estrutura através de encaixes e rebites POP, sem parafusos e ponteiras.",
        resumo:
          "Encosto ergonômico de aprox. 32 cm x 16 cm (espessura mínima de 4 mm), com duas cavidades, preso com encaixes e rebites POP, sem parafusos e ponteiras.",
      },
      {
        titulo: "PONTEIRAS",
        texto:
          "Injetadas em polipropileno na mesma cor do assento e encosto, com função de proteção da pintura evitando oxidação da estrutura metálica e também com a função de niveladora ao chão.",
        resumo: "Polipropileno injetado na cor do assento e encosto. Protegem a pintura contra oxidação e nivelam ao chão.",
      },
      {
        titulo: "ESTRUTURA",
        texto:
          "Estrutura metálica formada por dois tubos 20 x 20 mm com espessura de 1,6 mm, unindo o assento ao encosto. Dois tubos 20 x 20 mm sob o assento para reforço. Modelo de quatro pés em formato arqueado, possibilitando o empilhamento. Toda a estrutura é tratada por conjuntos de banhos químicos para proteção e longevidade, soldada pelo sistema MIG e pintada pelo sistema eletrostático epóxi-pó. Cadeira empilhável, facilitando a arrumação.",
        resumo:
          "Empilha fácil: quatro pés arqueados e dois tubos 20 x 20 mm (1,6 mm) unindo assento e encosto, mais dois tubos 20 x 20 mm sob o assento. Banhos químicos, solda MIG e pintura eletrostática epóxi-pó.",
      },
      {
        titulo: "MESA CENTRAL",
        texto:
          "Injetada em polipropileno, medindo 44 cm de raio, composta por travas laterais arredondadas unindo as mesas. Dispositivo necessário para arrumação e segurança do conjunto, para que não caia sobre os alunos. Dotada de 6 vãos e um vão central, medindo 5 cm de profundidade, ligada à estrutura através de 03 parafusos autoatarraxantes invisíveis.",
        resumo:
          "Polipropileno injetado de 44 cm de raio, com travas laterais arredondadas que unem as mesas. Tem 6 vãos e um vão central de 5 cm de profundidade, preso com 03 parafusos autoatarraxantes invisíveis.",
      },
      {
        titulo: "ESTRUTURA DA MESA CENTRAL",
        texto: "Composta por 04 tubos de aço industrial 20 x 20, formando a base da mesa aos pés.",
        resumo: "04 tubos de aço industrial 20 x 20, da base da mesa aos pés.",
      },
      {
        titulo: "PONTEIRAS DA MESA CENTRAL",
        texto:
          "Injetadas em polipropileno na mesma cor da mesa, medindo 10 cm de altura com 2,0 x 2,0 cm de largura x comprimento, com função de proteção da pintura evitando oxidação da estrutura metálica e também com a função de niveladora ao chão.",
        resumo:
          "Polipropileno injetado na cor da mesa, com 10 cm de altura e 2,0 x 2,0 cm. Protegem a pintura e nivelam ao chão.",
      },
    ],
  },
  "AFF 05": {
    // Cliente: infantil, juvenil e adulto. Texto base é do infantil (tampo 59 cm, assento 35 cm).
    tamanhos: ["infantil", "juvenil", "adulto"],
    titulo: "CONJUNTO DE MESA E CADEIRA EM RESINA – TAMANHO {TAMANHO}",
    secoes: [
      {
        titulo: "TAMPO",
        texto:
          "Injetado em ABS de alta resistência com superfície texturizada, evitando problema visual do aluno, dotado de porta-lápis na posição horizontal e porta-objeto ao lado esquerdo da prancheta, não atrapalhando o aluno. Prancheta medindo 56 cm x 35 cm e {ALTURA_TAMPO} da superfície do tampo ao chão. Fixada através de 08 parafusos invisíveis de alta resistência, dando maior sustentação à mesma.",
        resumo:
          "ABS texturizado, com porta-lápis horizontal e porta-objeto à esquerda. Prancheta de 56 cm x 35 cm, com {ALTURA_TAMPO} da superfície do tampo ao chão, presa com 08 parafusos invisíveis.",
      },
      {
        titulo: "SOB TAMPO",
        texto: "Confeccionado em aço maciço 1/4, medindo 55 x 35, arredondado por inteiro.",
        resumo: "Aço maciço 1/4 de 55 x 35, arredondado por inteiro.",
      },
      {
        titulo: "ESTRUTURA DA MESA",
        texto:
          "Em tubos de aço industrial 20 x 20 mm para os pés e barras de reforço em tubo 20 x 20 mm unindo as colunas.",
        resumo: "Pés em tubo de aço industrial 20 x 20 mm, com barras de reforço 20 x 20 mm unindo as colunas.",
      },
      { titulo: "PONTEIRAS DA MESA", texto: SAPATAS.texto, tituloResumo: "PONTEIRAS", resumo: SAPATAS.resumo },
      { titulo: "CADEIRA", ...CADEIRA },
      { titulo: "ASSENTO", ...ASSENTO },
      { titulo: "ENCOSTO", ...ENCOSTO },
      { titulo: "ESTRUTURA DA CADEIRA", ...ESTRUTURA_CADEIRA },
      { titulo: "PONTEIRAS DA CADEIRA", texto: SAPATAS.texto },
    ],
  },
  "AFF 06": {
    // Linha do professor: só tamanho adulto (pedido da cliente).
    tamanhos: ["adulto"],
    titulo: "CONJUNTO PARA PROFESSOR RETANGULAR – TAMANHO {TAMANHO}",
    secoes: [
      {
        titulo: "TAMPO",
        texto:
          "Em compensado de 15 mm medindo 110 cm x 55 cm, painel frontal em compensado de 15 mm. Bordas de acabamento em PVC branco. Altura da superfície do tampo ao chão de {ALTURA_TAMPO}.",
        resumo:
          "Compensado de 15 mm de 110 cm x 55 cm, com painel frontal de 15 mm e bordas em PVC branco. Fica a {ALTURA_TAMPO} da superfície do tampo ao chão.",
      },
      {
        titulo: "ESTRUTURA DA MESA",
        texto:
          "Formada por 02 colunas em cada lado que ligam o tampo aos pés, em tubo de aço industrial medindo 50 mm x 30 mm em formato retangular. Base dos pés em tubo 30 mm x 30 mm em formato de arco medindo no máximo 700 mm, com ponteiras em polipropileno virgem na mesma cor do tampo, acompanhando o design dos pés.",
        resumo:
          "Duas colunas por lado em tubo de aço industrial retangular 50 mm x 30 mm, ligando o tampo aos pés. Pés em arco de tubo 30 mm x 30 mm, de no máximo 700 mm, com ponteiras de polipropileno virgem na cor do tampo.",
      },
      { titulo: "CADEIRA", ...CADEIRA },
      { titulo: "ASSENTO", ...ASSENTO },
      { titulo: "ENCOSTO", ...ENCOSTO },
      { titulo: "ESTRUTURA DA CADEIRA", ...ESTRUTURA_CADEIRA },
      { titulo: "SAPATAS", ...SAPATAS },
    ],
  },
  // Texto da cliente rotulado "AFF 06"; é o conjunto aluno tetra-trapézio (AFF 04 no catálogo).
  "AFF 04": {
    tamanhos: ["maternal", "infantil", "juvenil"],
    titulo: "CONJUNTO ALUNO TETRA TRAPÉZIO – TAMANHO {TAMANHO}",
    secoes: [
      {
        titulo: "TAMPO",
        texto:
          "Injetado em resina ABS de alta resistência com leve textura. Medindo 68 cm na parte anterior, com 45 cm de profundidade. Medida do tampo ao chão: {ALTURA_TAMPO}. Com gomos laterais arredondados, possibilitando arrumações diferentes de círculos, sustentado por meio de encaixe, tornando as atividades didáticas mais funcionais no decorrer do ano letivo. Composto por um porta-lápis/caneta com capacidade para 4 lápis/canetas na parte superior. Bordas medindo 30 mm na parte anterior do tampo e 700 mm na parte inferior do tampo, com frisos aumentando a resistência. Tampo fixado à estrutura por meio de 5 parafusos autoatarraxantes invisíveis. Reforço do tampo composto de um tubo 20 x 20 circulando e sustentando o tampo.",
        resumo:
          "ABS de alta resistência com leve textura: 68 cm na parte anterior, 45 cm de profundidade e {ALTURA_TAMPO} do tampo ao chão. Gomos laterais arredondados, porta-lápis/caneta para 4 lápis/canetas, bordas de 30 mm (anterior) e 700 mm (inferior) com frisos, 5 parafusos autoatarraxantes invisíveis e reforço em tubo 20 x 20.",
      },
      {
        titulo: "SUPORTE PARA MOCHILA",
        texto:
          "1 suporte móvel injetado em ABS de alta resistência, para segurança do aluno e da mobília, na mesma cor do tampo (um em cada lado da mesa).",
        resumo: "1 suporte móvel em ABS de alta resistência, na cor do tampo, um de cada lado da mesa.",
      },
      {
        titulo: "PORTA-LIVROS",
        texto: "Confeccionado em resina termoplástica, fechado nas laterais e na parte da frente, fixado através de rebite POP.",
        resumo: "Resina termoplástica, fechado nas laterais e na frente, preso com rebite POP.",
      },
      {
        titulo: "SAPATAS DA MESA",
        texto:
          "Niveladoras e também com a função de proteção da pintura, injetadas em polipropileno virgem na mesma cor do tampo, com marca do fabricante em alto-relevo, fixadas à estrutura por meio de rebites POP. Medindo 185 mm x 30 mm.",
        resumo: "Niveladoras de 185 mm x 30 mm, em polipropileno virgem na cor do tampo, com marca em alto-relevo e rebites POP.",
      },
      { titulo: "CADEIRA", ...CADEIRA },
      { titulo: "ASSENTO", ...ASSENTO },
      { titulo: "ENCOSTO", ...ENCOSTO },
      { titulo: "ESTRUTURA DA CADEIRA", ...ESTRUTURA_CADEIRA },
      { titulo: "SAPATAS DA CADEIRA", ...SAPATAS },
    ],
  },
  "AFF 19": {
    tamanhos: ["adulto"],
    titulo: "CADEIRA UNIVERSITÁRIA COM PRANCHETA EM FÓRMICA – TAMANHO ADULTO",
    secoes: [
      {
        titulo: "PRANCHETA",
        texto:
          "Em compensado de 15 mm revestido em fórmica, com acabamento em PVC, medindo 50 x 60 x 36 cm. Assento e encosto anatômicos em resina de alta resistência.",
        resumo:
          "Compensado de 15 mm com fórmica e acabamento em PVC, de 50 x 60 x 36 cm. Assento e encosto anatômicos em resina de alta resistência.",
      },
      {
        titulo: "ASSENTO",
        texto:
          "Em resina plástica, fabricado pelo processo de injeção, fixado por meio de parafusos autoatarraxantes invisíveis. Assento medindo 400 mm x 400 mm, bem anatômico, aumentando o conforto e a saúde em relação à circulação sanguínea do aluno.",
        resumo:
          "Resina injetada de 400 mm x 400 mm, bem anatômica, presa com parafusos autoatarraxantes invisíveis. Aumenta o conforto e ajuda a circulação sanguínea do aluno.",
      },
      {
        titulo: "ENCOSTO",
        texto:
          "Com curvatura anatômica medindo 420 mm x 240 mm, espessura mínima de 5 mm, com duas cavidades revestindo a estrutura, fixado por meio de rebites POP invisíveis, aumentando a segurança e a vida útil do móvel.",
        resumo:
          "Encosto anatômico de 420 mm x 240 mm (espessura mínima de 5 mm), com duas cavidades, preso com rebites POP invisíveis.",
      },
      {
        titulo: "SUPORTE PARA MOCHILA",
        texto:
          "Móvel, injetado em ABS de alta resistência, para segurança do aluno e da mobília, na mesma cor do tampo, com a marca do fabricante em alto-relevo.",
        resumo: "Suporte móvel em ABS de alta resistência, na cor do tampo, com a marca em alto-relevo.",
      },
      {
        titulo: "ESTRUTURA",
        texto:
          "Em tubos de aço industrial. Dois tubos 20 x 20 mm ligando o encosto aos pés. Um tubo 20 x 20 com parede de 1,8 mm sustentando a prancheta ao encosto. Dois tubos 20 x 20 mm na parte frontal da cadeira. Toda a estrutura metálica é fabricada em tubo de aço industrial tratado por conjuntos de banhos químicos para proteção e longevidade da estrutura, interligada por solda MIG e pintada pelo sistema eletrostático epóxi-pó.",
        resumo:
          "Tubos de aço industrial: dois 20 x 20 mm ligam encosto e pés, um 20 x 20 (parede de 1,8 mm) liga prancheta e encosto, dois 20 x 20 mm na frente. Banhos químicos, solda MIG e pintura eletrostática epóxi-pó.",
      },
      {
        titulo: "PORTA-LIVROS",
        texto: "Em gradil de ferro de ¼.",
        resumo: "Gradil de ferro de ¼.",
      },
    ],
  },
  "AFF 25e": {
    tamanhos: ["maternal", "infantil", "juvenil", "adulto"],
    titulo: "CONJUNTO REFEITÓRIO – MESA 2,00 m x 0,70 m, ALTURA {ALTURA_TAMPO} – TAMANHO {TAMANHO}",
    secoes: [
      {
        titulo: "MESA",
        texto:
          "Com tampo em compensado de 15 mm revestido em fórmica, com os cantos arredondados e acabamento em PVC, fixado à estrutura por meio de parafusos autoatarraxantes.",
        resumo:
          "Tampo em compensado de 15 mm com fórmica, cantos arredondados e acabamento em PVC, preso à estrutura com parafusos autoatarraxantes.",
      },
      {
        titulo: "ESTRUTURA DA MESA",
        texto:
          "Em tubos de aço industrial. Dois tubos 20 x 30 mm para fixação do tampo às colunas. Colunas em tubo 60 x 30 mm ligando o tampo aos pés. Um tubo 30 x 30 mm para reforço unindo as colunas. Pés em tubo 30 x 30 em forma de arco com raio medindo 700 mm.",
        resumo:
          "Tubos de aço industrial: dois 20 x 30 mm prendem o tampo às colunas, colunas de 60 x 30 mm ligam tampo e pés, um tubo 30 x 30 mm reforça. Pés em arco de tubo 30 x 30, com raio de 700 mm.",
      },
      {
        titulo: "SAPATAS DA MESA",
        texto:
          "Antiderrapantes e niveladoras, também com a função de proteção da pintura, em formato quadrado acompanhando o mesmo design dos pés, com o nome do fabricante em alto-relevo, medindo aproximadamente 30 mm x 34 mm x 40 mm e 185 mm x 30 mm x 34 mm, fabricadas em polipropileno virgem, injetadas na mesma cor do tampo e fixadas à estrutura por meio de rebites galvanizados.",
        resumo:
          "Antiderrapantes e niveladoras, em polipropileno virgem na cor do tampo, com o nome do fabricante em alto-relevo. Medem aproximadamente 30 mm x 34 mm x 40 mm e 185 mm x 30 mm x 34 mm, presas com rebites galvanizados.",
      },
      {
        titulo: "BANCO",
        texto:
          "Com assento e encosto em compensado de 15 mm revestido em fórmica brilho para facilitar a limpeza da mobília, bordas arredondadas e acabamento em PVC, fixado à estrutura por meio de parafusos.",
        resumo:
          "Assento e encosto em compensado de 15 mm com fórmica brilho, que facilita a limpeza. Bordas arredondadas, acabamento em PVC e fixação com parafusos.",
      },
      {
        titulo: "ESTRUTURA DO BANCO",
        texto:
          "Em tubos de aço industrial 20 x 20 mm com parede de 1,8 mm ligando o encosto ao assento. Dois tubos 50 x 30 mm sob o assento. Toda a estrutura metálica é fabricada em tubo de aço industrial tratado por conjuntos de banhos químicos para proteção e longevidade da estrutura, interligada por solda MIG e pintada pelo sistema eletrostático epóxi-pó.",
        resumo:
          "Tubos de aço industrial 20 x 20 mm (parede de 1,8 mm) ligam encosto e assento, mais dois tubos 50 x 30 mm sob o assento. Banhos químicos, solda MIG e pintura eletrostática epóxi-pó.",
      },
      { titulo: "SAPATAS DO BANCO", ...SAPATAS },
    ],
  },
};

export function getTamanho(slug: TamanhoSlug): TamanhoInfo {
  const t = TAMANHOS.find((x) => x.slug === slug);
  if (!t) throw new Error(`Tamanho desconhecido: ${slug}`);
  return t;
}

/** Tamanhos disponíveis do produto (vazio se não houver descritivo). */
export function tamanhosDoProduto(codigo: string): TamanhoInfo[] {
  return (descritivos[codigo]?.tamanhos ?? []).map(getTamanho);
}

export function temDescritivo(codigo: string): boolean {
  return codigo in descritivos;
}

function aplicar(texto: string, t: TamanhoInfo): string {
  return texto
    .replaceAll("{TAMANHO}", t.nome.toUpperCase())
    .replaceAll("{ALTURA_TAMPO}", t.tampo)
    .replaceAll("{ALTURA_ASSENTO}", t.assento);
}

/** Resumo do descritivo em uma linha, sem fixar tamanho (as alturas ficam na tabela do produto). */
export function resumoDescritivo(codigo: string): string {
  const base = descritivos[codigo];
  if (!base) return "";
  const texto = base.secoes.flatMap((s) => (s.resumo ? [`${tituloNormal(s.tituloResumo ?? s.titulo)}: ${s.resumo}`] : [])).join(" ");
  return `${tituloNormal(base.titulo.replace(/ – TAMANHO \{TAMANHO\}/, ""))}. ${texto}`
    .replaceAll("{TAMANHO}", "conforme o tamanho")
    .replaceAll("{ALTURA_TAMPO}", "(altura por tamanho)")
    .replaceAll("{ALTURA_ASSENTO}", "(altura por tamanho)");
}

/** Títulos do resumo em caixa normal ("ESTRUTURA DA MESA" → "Estrutura da mesa"); o completo mantém a caixa alta. */
function tituloNormal(titulo: string): string {
  const t = titulo.toLowerCase();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** Gera o descritivo do produto no tamanho pedido, trocando só os marcadores. */
export function gerarDescritivo(codigo: string, tamanho: TamanhoSlug): DescritivoGerado | null {
  const base = descritivos[codigo];
  if (!base || !base.tamanhos.includes(tamanho)) return null;
  const info = getTamanho(tamanho);
  const titulo = aplicar(base.titulo, info);
  const secoes = base.secoes.map((s) => ({ titulo: s.titulo, texto: aplicar(s.texto, info) }));
  const resumo = base.secoes.flatMap((s) =>
    s.resumo ? [{ titulo: tituloNormal(s.tituloResumo ?? s.titulo), texto: aplicar(s.resumo, info) }] : [],
  );
  const textoPlano = [titulo, ...secoes.map((s) => `${s.titulo} – ${s.texto}`)].join("\n");
  return { tamanho: info, titulo, secoes, resumo, textoPlano };
}
