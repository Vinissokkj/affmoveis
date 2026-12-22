import { sugerirOrcamento } from "@/lib/assistente/sugerir";

const LIMITE = 10;
const JANELA_MS = 60_000;
const pedidos = new Map<string, number[]>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconhecido";
  const agora = Date.now();
  const recentes = (pedidos.get(ip) ?? []).filter((t) => agora - t < JANELA_MS);
  if (recentes.length >= LIMITE) {
    return Response.json({ erro: "Muitos pedidos em pouco tempo. Aguarde um minuto e tente de novo." }, { status: 429 });
  }
  recentes.push(agora);
  pedidos.set(ip, recentes);

  const corpo = await request.json().catch(() => null);
  const texto = typeof corpo?.texto === "string" ? corpo.texto.trim() : "";
  if (!texto) return Response.json({ erro: "Descreva o que a escola precisa." }, { status: 400 });
  if (texto.length > 2000) {
    return Response.json({ erro: "O texto passou de 2000 caracteres. Resuma o pedido." }, { status: 400 });
  }

  try {
    const { resposta } = await sugerirOrcamento(texto);
    return Response.json(resposta);
  } catch (e) {
    console.error("[assistente] falha na IA", e);
    return Response.json(
      { erro: "Não foi possível gerar a sugestão agora. Tente de novo ou monte o orçamento pelo catálogo." },
      { status: 502 },
    );
  }
}
