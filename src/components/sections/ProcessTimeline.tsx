import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/services";

export function ProcessTimeline() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Um atendimento simples, do primeiro contato à solução"
          align="center"
          className="mx-auto"
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal
                key={step.step}
                as="li"
                delay={index * 80}
                className="relative flex flex-col rounded-xl border border-line bg-surface p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-lg bg-navy text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span
                    className="font-heading text-4xl font-bold text-line"
                    aria-hidden
                  >
                    {String(step.step).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mb-2 font-heading text-lg font-semibold uppercase tracking-wide text-navy">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
