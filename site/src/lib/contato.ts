// Canais de contato da loja. WhatsApp: DDI + DDD + número, só dígitos.
export const WHATSAPP = "5511913021164"; // (11) 91302-1164
export const INSTAGRAM = "https://www.instagram.com/psantorojoias";

/** Link do WhatsApp com a mensagem já escrita. Sem número configurado, devolve null. */
export function linkWhatsApp(texto: string) {
  return WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}` : null;
}
