import { site } from "./site";

/**
 * Mensagens pré-preenchidas para cada contexto de contato.
 * Todas passam por encodeURIComponent ao gerar o link.
 */
export const whatsappMessages = {
  general:
    "Olá! Encontrei a MC Locações e Serviços pelo site e gostaria de solicitar mais informações.",
  quote:
    "Olá! Encontrei a MC Locações e Serviços pelo site e gostaria de solicitar um orçamento.",
  pumps:
    "Olá! Encontrei a MC Locações e Serviços pelo site e gostaria de consultar uma bomba para minha necessidade.",
  well: "Olá! Gostaria de solicitar uma avaliação ou orçamento relacionado a poço artesiano.",
  drilling:
    "Olá! Gostaria de avaliar a perfuração de um poço artesiano na minha propriedade.",
  solar:
    "Olá! Gostaria de avaliar uma solução de bombeamento de água com energia solar.",
  assistance:
    "Olá! Preciso de assistência técnica para o meu sistema de bombeamento / poço.",
  emergency:
    "Olá! Meu sistema parou de bombear água e preciso de atendimento. Podem me ajudar?",
  hydrometer:
    "Olá! Gostaria de informações sobre venda e instalação de hidrômetros.",
  equipment:
    "Olá! Gostaria de consultar a disponibilidade de equipamentos e acessórios.",
} as const;

export type WhatsappContext = keyof typeof whatsappMessages;

/**
 * Monta um link wa.me com a mensagem devidamente codificada.
 */
export function whatsappUrl(
  message: string = whatsappMessages.general,
): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

/**
 * Atalho para gerar o link a partir de um contexto conhecido.
 */
export function whatsappLink(context: WhatsappContext = "general"): string {
  return whatsappUrl(whatsappMessages[context]);
}

/** Link de ligação telefônica */
export const phoneUrl = `tel:+${site.phoneDigits}`;
