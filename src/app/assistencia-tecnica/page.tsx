import type { Metadata } from "next";
import { AlertTriangle, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { images } from "@/data/images";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

const path = "/assistencia-tecnica";

export const metadata: Metadata = pageMetadata({
  title: "Assistência técnica em bombas e poços",
  description:
    "Avaliação de falhas no bombeamento, verificação de bombas e componentes, manutenção de poços, substituição de equipamentos e verificação de vazão em Ituiutaba e região.",
  path,
});

const services = [
  {
    title: "Avaliação de falhas no bombeamento",
    description:
      "Identificamos o que pode estar impedindo o sistema de levar água como antes.",
  },
  {
    title: "Verificação de bomba e componentes",
    description:
      "Análise do conjunto de bombeamento e dos componentes ligados ao funcionamento.",
  },
  {
    title: "Manutenção em sistemas de poço",
    description:
      "Cuidados corretivos para restabelecer o funcionamento do sistema do poço.",
  },
  {
    title: "Substituição de equipamentos",
    description:
      "Troca de bombas e componentes quando a reposição é o caminho mais indicado.",
  },
  {
    title: "Verificação de vazão",
    description:
      "Avaliação do volume de água entregue pelo sistema em relação à necessidade.",
  },
  {
    title: "Orientação para novos equipamentos",
    description:
      "Ajuda na escolha do equipamento adequado quando é hora de atualizar o sistema.",
  },
];

export default function AssistenciaPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Assistência técnica", path }]} />
      <PageHero
        eyebrow="Assistência técnica"
        title="Assistência em bombas, poços e sistemas de bombeamento"
        description="Quando o sistema apresenta falhas, avaliamos, orientamos e ajudamos a colocar a água de volta para a sua propriedade."
        image={images.pocoArtesiano}
      >
        <Button href={whatsappLink("assistance")} external variant="solar" size="lg">
          <MessageCircle className="size-5" aria-hidden />
          Solicitar atendimento
        </Button>
      </PageHero>

      {/* Bloco de emergência comercial */}
      <section className="bg-white pt-12">
        <Container>
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-solar/50 bg-solar/10 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-solar text-navy">
                <AlertTriangle className="size-6" aria-hidden />
              </span>
              <div>
                <h2 className="font-heading text-2xl font-semibold uppercase tracking-wide text-navy">
                  Seu sistema parou de bombear água?
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Descreva o que está acontecendo pelo WhatsApp que orientamos os
                  próximos passos para o seu atendimento.
                </p>
              </div>
            </div>
            <Button
              href={whatsappLink("emergency")}
              external
              variant="primary"
              size="lg"
              className="w-full shrink-0 sm:w-auto"
            >
              <MessageCircle className="size-5" aria-hidden />
              Solicitar atendimento pelo WhatsApp
            </Button>
          </div>
        </Container>
      </section>

      <FeatureGrid
        eyebrow="O que avaliamos"
        title="Serviços de assistência técnica"
        features={services}
      />

      <ProcessTimeline />

      <FinalCta
        title="Precisa de assistência para o seu sistema?"
        description="Fale com a MC Locações e Serviços e explique a situação do seu poço ou bomba. Orientamos você pelo WhatsApp."
        context="assistance"
      />

      <JsonLd
        data={serviceSchema({
          name: "Assistência técnica em bombas e poços",
          description:
            "Avaliação de falhas, verificação de bombas e componentes, manutenção, substituição de equipamentos e verificação de vazão.",
          path,
        })}
      />
    </>
  );
}
