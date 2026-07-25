import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { reasons } from "@/data/services";

export function WhyChooseUs() {
  return (
    <section className="bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Por que a MC Locações"
          title="Motivos reais para resolver o assunto água com a gente"
          description="Sem promessas exageradas: atendimento próximo, orientação técnica e suporte de verdade, antes e depois da contratação."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Reveal
              key={reason.title}
              delay={index * 60}
              className="flex h-full gap-4 rounded-xl border border-line bg-white p-6 shadow-card"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-100 text-brand">
                <Check className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="mb-1.5 font-heading text-lg font-semibold uppercase tracking-wide text-navy">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
