import { cookies } from "next/headers";
import { esquemaPedido } from "@/lib/assistente/esquema";
import { sugerirOrcamento } from "@/lib/assistente/sugerir";
import { MENSAGENS_POR_DIA } from "@/lib/assistente/tipos";

const LIMITE = 10;
const JANELA_MS = 60_000;
const pedidos = new Map<string, number[]>();

/** Guarda "dia:mensagens"; no dia seguinte a contagem recomeça. */
const COOKIE = "assistente_uso";
const hoje = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });

export async function POST(request: Request) {
  const guardados = await cookies();
  const [dia, total] = (guardados.get(COOKIE)?.value ?? "").split(":");
  const usadas = dia === hoje() ? Number(total) || 0 : 0;
  if (usadas >= MENSAGENS_POR_DIA) {
    return Response.json(
      {
        erro: `Você chegou ao limite de ${MENSAGENS_POR_DIA} mensagens por dia. Continue com a nossa equipe pelo WhatsApp ou volte amanhã.`,
        limite: true,
      },
      { status: 429 },
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconhecido";
  const agora = Date.now();
  const recentes = (pedidos.get(ip) ?? []).filter((t) => agora - t < JANELA_MS);
  if (recentes.length >= LIMITE) {
    return Response.json({ erro: "Muitos pedidos em pouco tempo. Aguarde um minuto e tente de novo." }, { status: 429 });
  }
  recentes.push(agora);
  pedidos.set(ip, recentes);

  const pedido = esquemaPedido.safeParse(await request.json().catch(() => null));
  if (!pedido.success) return Response.json({ erro: pedido.error.issues[0].message }, { status: 400 });

  try {
    const { resposta } = await sugerirOrcamento(pedido.data.mensagens);
    guardados.set(COOKIE, `${hoje()}:${usadas + 1}`, { httpOnly: true, sameSite: "lax", maxAge: 86_400 });
    return Response.json(resposta);
  } catch (e) {
    console.error("[assistente] falha na IA", e);
    return Response.json(
      { erro: "Não foi possível responder agora. Tente de novo ou monte o orçamento pelo catálogo." },
      { status: 502 },
    );
  }
}
