import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { images } from "@/data/images";
import { whatsappLink } from "@/lib/whatsapp";

const categories = [
  "Bombas submersas para poços",
  "Soluções para diferentes vazões",
  "Sistemas para propriedades rurais",
  "Equipamentos para reposição",
  "Componentes e acessórios",
];

export function PumpsSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative order-last aspect-[4/3] overflow-hidden rounded-2xl bg-surface shadow-card lg:order-first">
            <Image
              src={images.bombasSubmersas.src}
              alt={images.bombasSubmersas.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="Bombas submersas"
              title="Bombas para diferentes profundidades e necessidades"
              description="Encontre a solução adequada para captação, elevação e distribuição de água em propriedades rurais, residências, comércios e demais aplicações."
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {categories.map((cat) => (
                <li key={cat} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-solar-600" aria-hidden />
                  {cat}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href={whatsappLink("pumps")} external variant="primary" size="lg">
                <MessageCircle className="size-5" aria-hidden />
                Consultar uma bomba
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
