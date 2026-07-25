import { MessageCircle, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { phoneUrl, whatsappLink, type WhatsappContext } from "@/lib/whatsapp";

type FinalCtaProps = {
  title?: string;
  description?: string;
  context?: WhatsappContext;
};

export function FinalCta({
  title = "Precisa de água, bomba ou assistência para seu poço?",
  description = "Fale diretamente com a MC Locações e Serviços e explique sua necessidade. O orçamento pode ser feito pelo WhatsApp.",
  context = "quote",
}: FinalCtaProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-16 text-white lg:py-20">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(7,136,209,0.35),transparent_55%)]"
      />
      <Container className="text-center">
        <h2 className="heading-condensed mx-auto max-w-3xl text-3xl text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={whatsappLink(context)} external variant="solar" size="lg">
            <MessageCircle className="size-5" aria-hidden />
            Chamar no WhatsApp
          </Button>
          <Button href={phoneUrl} external variant="outline-light" size="lg">
            <Phone className="size-5" aria-hidden />
            Ligar agora
          </Button>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-2 text-white/80 sm:flex-row sm:gap-6">
          <span className="flex items-center gap-2 text-lg font-semibold text-white">
            <Phone className="size-5 text-solar" aria-hidden />
            {site.phoneDisplay}
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="size-5 text-solar" aria-hidden />
            {site.location}
          </span>
        </div>
      </Container>
    </section>
  );
}
