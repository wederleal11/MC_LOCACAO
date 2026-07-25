import { MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/whatsapp";

export function ServiceArea() {
  return (
    <section className="bg-surface py-16 lg:py-20">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center rounded-2xl border border-line bg-white p-8 text-center shadow-card sm:p-10">
          <span className="mb-5 inline-flex size-14 items-center justify-center rounded-full bg-accent-100 text-brand">
            <MapPin className="size-7" aria-hidden />
          </span>
          <h2 className="heading-condensed text-2xl text-navy sm:text-3xl">
            Atendemos Ituiutaba e região
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            A disponibilidade do atendimento em outras localidades deve ser
            confirmada diretamente com a empresa. Fale com a gente e informe a
            sua cidade — verificamos a possibilidade de atender você.
          </p>
          <div className="mt-7">
            <Button href={whatsappLink("general")} external variant="primary" size="lg">
              <MessageCircle className="size-5" aria-hidden />
              Confirmar atendimento na minha região
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
