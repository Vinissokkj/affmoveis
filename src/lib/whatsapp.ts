import { contato, isPendente } from "@/content/site";

/**
 * Link do WhatsApp comercial (https://wa.me/<número>?text=<mensagem>).
 * Retorna null enquanto NEXT_PUBLIC_WHATSAPP não estiver definido.
 */
export function whatsappUrl(mensagem?: string): string | null {
  if (isPendente(contato.whatsapp)) return null;
  const numero = contato.whatsapp.replace(/\D/g, "");
  if (!numero) return null;
  return `https://wa.me/${numero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;
}
