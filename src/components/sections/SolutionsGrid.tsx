import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { solutions } from "@/data/services";

export function SolutionsGrid() {
  return (
    <section id="solucoes" className="bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Nossas soluções"
          title="Tudo o que sua propriedade precisa em captação e bombeamento de água"
          description="Da bomba certa à perfuração e assistência do poço — com fornecimento e suporte no mesmo lugar."
        />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <Reveal key={solution.slug} delay={index * 60} className="h-full">
              <SolutionCard solution={solution} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
