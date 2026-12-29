/** Contrato da rota POST /api/assistente (a tela depende destes tipos). */
export type ItemSugerido = {
  slug: string;
  codigo: string;
  nome: string;
  quantidade: number;
  pessoas?: number;
  lugares?: number;
  ambiente?: string;
  /** Nome da cor pedida, só quando o produto tem essa cor. */
  corEstrutura?: string;
  corTampo?: string;
};

/** Alternativa do catálogo para a pessoa trocar ou escolher. */
export type OpcaoCatalogo = { slug: string; codigo: string; nome: string };

export type Mensagem = { papel: "usuario" | "assistente"; texto: string };

/** Mensagens que cada visitante pode enviar por dia (contadas em cookie). */
export const MENSAGENS_POR_DIA = 20;
export const MAX_MENSAGENS = 20;
export const MAX_TEXTO_USUARIO = 2000;
export const MAX_TEXTO_ASSISTENTE = 3000;

/** Cada resposta traz a lista completa e atualizada da conversa, não só o que mudou. */
export type RespostaAssistente = {
  mensagem: string;
  itens: ItemSugerido[];
  opcoes: OpcaoCatalogo[];
  perguntas: string[];
  naoAtendidos: string[];
  /** Dúvida que o site não responde: a tela oferece o WhatsApp da fábrica com ela já escrita. */
  duvidaWhatsapp?: string;
};
