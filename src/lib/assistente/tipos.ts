/** Contrato da rota POST /api/assistente (a tela depende destes tipos). */
export type ItemSugerido = {
  slug: string;
  codigo: string;
  nome: string;
  quantidade: number;
  pessoas?: number;
  lugares?: number;
  ambiente?: string;
};

export type RespostaAssistente = {
  itens: ItemSugerido[];
  perguntas: string[];
  naoAtendidos: string[];
};
