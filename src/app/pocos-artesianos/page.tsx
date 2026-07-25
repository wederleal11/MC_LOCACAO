import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Notice } from "@/components/ui/Notice";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { images } from "@/data/images";
import { wellsFaq } from "@/data/faq";
import { pageMetadata, serviceSchema, faqSchema } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

const path = "/pocos-artesianos";

export const metadata: Metadata = pageMetadata({
  title: "Poços artesianos: perfuração e assistência",
  description:
    "Perfuração de poços artesianos, instalação de equipamentos, substituição de bombas, manutenção e hidrômetros em Ituiutaba e região. Solicite avaliação pelo WhatsApp.",
  path,
});

const services = [
  {
    title: "Perfuração de poços",
    description:
      "Avaliação e perfuração de poços artesianos com equipe e equipamentos adequados a cada terreno.",
  },
  {
    title: "Instalação de equipamentos",
    description:
      "Montagem de bombas, tubulações e componentes para deixar o poço pronto para uso.",
  },
  {
    title: "Assistência em sistemas existentes",
    description:
      "Verificação e reparo de falhas no bombeamento de poços já instalados, mesmo que feitos por terceiros.",
  },
  {
    title: "Substituição e avaliação de bombas",
    description:
      "Análise do conjunto de bombeamento e troca de equipamentos quando necessário.",
  },
  {
    title: "Manutenção",
    description:
      "Cuidados preventivos e corretivos para manter o sistema funcionando com regularidade.",
  },
  {
    title: "Hidrômetros e componentes",
    description:
      "Venda e instalação de hidrômetros e componentes para medição e controle da água.",
  },
];

export default function PocosPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Poços artesianos", path }]} />
      <PageHero
        eyebrow="Poços artesianos"
        title="Perfuração e assistência para poços artesianos"
        description="Da avaliação da necessidade à manutenção do sistema, cuidamos do seu poço com orientação técnica e equipamentos adequados."
        image={images.perfuracao}
      >
        <Button href={whatsappLink("well")} external variant="solar" size="lg">
          <MessageCircle className="size-5" aria-hidden />
          Solicitar avaliação
        </Button>
      </PageHero>

      <FeatureGrid
        eyebrow="O que fazemos"
        title="Soluções completas para o seu poço"
        description="Fornecimento, instalação e assistência reunidos no mesmo parceiro."
        features={services}
      />

      <section className="bg-surface py-4">
        <Container>
          <Notice>
            A viabilidade, a profundidade e as características do serviço dependem
            da avaliação do local e das condições técnicas. Não trabalhamos com
            promessas de água garantida ou profundidade exata sem análise.
          </Notice>
        </Container>
      </section>

      <ProcessTimeline />

      <FaqAccordion
        items={wellsFaq}
        title="Perguntas frequentes sobre poços artesianos"
        background="surface"
      />

      <FinalCta
        title="Quer avaliar a perfuração ou a manutenção do seu poço?"
        description="Descreva sua situação pelo WhatsApp e receba orientação e orçamento adequados à sua propriedade."
        context="well"
      />

      <JsonLd
        data={serviceSchema({
          name: "Perfuração e assistência em poços artesianos",
          description:
            "Perfuração de poços artesianos, instalação de equipamentos, substituição de bombas, manutenção e hidrômetros.",
          path,
        })}
      />
      <JsonLd data={faqSchema(wellsFaq)} />
    </>
  );
}
