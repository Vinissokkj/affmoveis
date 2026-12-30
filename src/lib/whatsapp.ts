import { contato, isPendente } from "@/content/site";

/** Mensagem automática de todos os botões de WhatsApp (texto definido pela cliente). */
export const MENSAGEM_PADRAO = "Olá! Gostaria de conhecer as opções de mobiliário escolar da AFF Móveis.";

/**
 * Link do WhatsApp comercial (https://wa.me/<número>?text=<mensagem padrão>).
 * Retorna null enquanto NEXT_PUBLIC_WHATSAPP não estiver definido.
 */
export function whatsappUrl(): string | null {
  if (isPendente(contato.whatsapp)) return null;
  const numero = contato.whatsapp.replace(/\D/g, "");
  if (!numero) return null;
  return `https://wa.me/${numero}?text=${encodeURIComponent(MENSAGEM_PADRAO)}`;
}
