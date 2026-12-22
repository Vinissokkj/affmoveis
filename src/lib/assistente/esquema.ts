import { z } from "zod";

/** Saída da IA: ela não faz contas, devolve `pessoas` ou `quantidade`. */
export const esquemaSaidaIA = z.object({
  itens: z.array(
    z.object({
      codigo: z.string(),
      pessoas: z.int().positive().optional(),
      quantidade: z.int().positive().optional(),
      ambiente: z.string().optional(),
    }),
  ),
  perguntas: z.array(z.string()),
  naoAtendidos: z.array(z.string()),
});

export type SaidaIA = z.infer<typeof esquemaSaidaIA>;
