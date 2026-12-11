// Dados de contacto da loja — PLACEHOLDERS.
// Substituir WHATSAPP_NUMBER pelo número real (formato internacional, só dígitos)
// quando este voltar a estar disponível. A lógica do link continua funcional:
// com o número preenchido, os links de WhatsApp voltam a funcionar.
export const WHATSAPP_NUMBER = "SEU_NUMERO_AQUI";

// Nome público da loja — placeholder neutro.
export const STORE_NAME = "Catálogo de Joias";

/** Constrói um link de WhatsApp com o número configurado e uma mensagem opcional. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
