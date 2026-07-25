import Image from "next/image";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { images } from "@/data/images";
import { whatsappLink } from "@/lib/whatsapp";

const benefits = [
  "Avaliação da necessidade",
  "Equipe especializada",
  "Equipamentos adequados",
  "Suporte para instalação e manutenção",
  "Soluções pensadas para cada propriedade",
];

export function WellsSection() {
  return (
    <section className="bg-surface py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-card">
            <Image
              src={images.perfuracao.src}
              alt={images.perfuracao.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="Poços artesianos"
              title="Perfuração e assistência para poços artesianos"
              description="Da avaliação inicial à manutenção, cuidamos do seu poço com equipe e equipamentos adequados para cada realidade."
            />
            <ul className="mt-6 space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                  {benefit}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-lg border border-line bg-white p-4 text-sm text-muted">
              A viabilidade, a profundidade e as características do serviço
              dependem da avaliação do local e das condições técnicas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappLink("well")} external variant="primary" size="lg">
                <MessageCircle className="size-5" aria-hidden />
                Solicitar orçamento
              </Button>
              <Button href="/pocos-artesianos" variant="outline" size="lg">
                Ver página de poços
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
