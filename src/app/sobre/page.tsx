import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { FinalCta } from "@/components/sections/FinalCta";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/sobre";

export const metadata: Metadata = pageMetadata({
  title: "Sobre a empresa",
  description:
    "A MC Locações e Serviços atua em Ituiutaba e região com soluções em bombas, poços artesianos, hidrômetros, perfuração e bombeamento solar.",
  path,
});

const pillars = [
  {
    title: "Atendimento próximo",
    description:
      "Você fala diretamente com quem entende do assunto, com clareza e sem burocracia.",
  },
  {
    title: "Orientação técnica",
    description:
      "Ajudamos a entender a necessidade da propriedade antes de indicar qualquer solução.",
  },
  {
    title: "Soluções adequadas a cada cenário",
    description:
      "Bombas, poços, hidrômetros e bombeamento solar conforme a realidade de cada cliente.",
  },
  {
    title: "Compromisso com o serviço",
    description:
      "Seriedade no fornecimento de equipamentos e na execução dos serviços contratados.",
  },
  {
    title: "Clareza durante o atendimento",
    description:
      "Informações honestas sobre o que é possível fazer, sem promessas exageradas.",
  },
  {
    title: "Suporte antes e depois",
    description:
      "Acompanhamento na escolha do equipamento e apoio após a instalação ou o serviço.",
  },
];

export default function SobrePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Sobre", path }]} />
      <PageHero
        eyebrow="Sobre a empresa"
        title="Soluções em água para Ituiutaba e região"
        description="Venda e assistência em um só lugar, com atendimento próximo e orientação técnica em cada etapa."
        image={images.perfuracao}
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface shadow-card">
              <Image
                src={images.pocoArtesiano.src}
                alt={images.pocoArtesiano.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="Quem somos"
                title="A MC Locações e Serviços"
              />
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  A {site.name} atua em Ituiutaba e região oferecendo soluções
                  relacionadas à captação, bombeamento e distribuição de água. A
                  empresa reúne venda de bombas e equipamentos, assistência em
                  poços artesianos, hidrômetros, perfuração e soluções de
                  bombeamento com energia solar.
                </p>
                <p>
                  Nosso foco é entender a necessidade de cada propriedade — rural
                  ou urbana — e indicar o caminho mais adequado, com fornecimento
                  e suporte no mesmo lugar. Do primeiro contato à assistência, o
                  atendimento é direto e próximo.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FeatureGrid
        eyebrow="Nossos pilares"
        title="O que orienta o nosso trabalho"
        features={pillars}
        background="surface"
      />

      <FinalCta context="general" />
    </>
  );
}
