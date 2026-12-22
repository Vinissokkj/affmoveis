import { z } from "zod";
import { MAX_MENSAGENS, MAX_TEXTO_ASSISTENTE, MAX_TEXTO_USUARIO } from "./tipos";

const INVALIDA = "Conversa inválida. Comece uma nova conversa.";

/** Corpo de POST /api/assistente. */
export const esquemaPedido = z.object(
  {
    mensagens: z
      .array(
        z.discriminatedUnion(
          "papel",
          [
            z.object({
              papel: z.literal("usuario"),
              texto: z
                .string(INVALIDA)
                .trim()
                .min(1, "Descreva o que a escola precisa.")
                .max(MAX_TEXTO_USUARIO, `A mensagem passou de ${MAX_TEXTO_USUARIO} caracteres. Resuma o pedido.`),
            }),
            z.object({
              papel: z.literal("assistente"),
              texto: z.string(INVALIDA).trim().min(1, INVALIDA).max(MAX_TEXTO_ASSISTENTE, INVALIDA),
            }),
          ],
          INVALIDA,
        ),
        INVALIDA,
      )
      .max(MAX_MENSAGENS, "A conversa ficou longa demais. Comece uma nova conversa.")
      .refine((m) => m[0]?.papel === "usuario" && m.at(-1)?.papel === "usuario", INVALIDA),
  },
  INVALIDA,
);

/** Saída da IA: ela não faz contas, devolve `pessoas` ou `quantidade`. */
export const esquemaSaidaIA = z.object({
  itens: z.array(
    z.object({
      codigo: z.string(),
      pessoas: z.int().positive().optional(),
      quantidade: z.int().positive().optional(),
      ambiente: z.string().optional(),
      corEstrutura: z.string().optional(),
      corTampo: z.string().optional(),
    }),
  ),
  /** Códigos de outros produtos do catálogo que também servem. */
  opcoes: z.array(z.string()),
  perguntas: z.array(z.string()),
  naoAtendidos: z.array(z.string()),
  mensagem: z.string(),
  duvidaWhatsapp: z.string().optional(),
});

export type SaidaIA = z.infer<typeof esquemaSaidaIA>;
