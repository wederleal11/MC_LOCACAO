import { MapPin, Boxes, Wrench, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";

const items = [
  { icon: MapPin, label: "Atendimento em Ituiutaba e região" },
  { icon: Boxes, label: "Equipamentos para diferentes necessidades" },
  { icon: Wrench, label: "Assistência técnica especializada" },
  { icon: MessageCircle, label: "Orçamento direto pelo WhatsApp" },
];

export function TrustBar() {
  return (
    <section className="border-b border-line bg-white" aria-label="Diferenciais">
      <Container className="py-6">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className="flex items-center gap-3 text-sm font-medium text-ink"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-100 text-brand">
                  <Icon className="size-5" aria-hidden />
                </span>
                {item.label}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
