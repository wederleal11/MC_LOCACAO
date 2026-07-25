import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Botão flutuante de WhatsApp.
 * Ícone apenas no celular, ícone + texto no desktop.
 */
export function WhatsappFloat() {
  return (
    <a
      href={whatsappLink("general")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp com a MC Locações e Serviços"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-[1.03] hover:bg-[#1FB855] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy motion-reduce:hover:scale-100"
    >
      <MessageCircle className="size-6 shrink-0" aria-hidden />
      <span className="hidden pr-1 text-sm font-semibold sm:inline">
        Fale conosco
      </span>
    </a>
  );
}
