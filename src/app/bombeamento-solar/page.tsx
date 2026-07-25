import type { Metadata } from "next";
import Image from "next/image";
import { Sun, Droplets, MapPin, Gauge, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Notice } from "@/components/ui/Notice";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { SolarSizingForm } from "@/components/forms/SolarSizingForm";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { images } from "@/data/images";
import { pageMetadata, serviceSchema } from "@/lib/seo";

const path = "/bombeamento-solar";

export const metadata: Metadata = pageMetadata({
  title: "Bombeamento solar de água",
  description:
    "Sistemas de bombeamento de água movidos a energia solar para propriedades rurais em Minas Gerais. Ideal para áreas com fornecimento elétrico limitado. Faça um pré-orçamento.",
  path,
});

const howItWorks = [
  {
    icon: Sun,
    title: "Os painéis captam a energia do sol",
    text: "A luz solar é convertida em energia para alimentar o sistema durante o dia.",
  },
  {
    icon: Gauge,
    title: "O controlador gerencia o funcionamento",
    text: "A energia é gerenciada e direcionada para acionar a bomba de forma automatizada.",
  },
  {
    icon: Droplets,
    title: "A bomba eleva a água do poço",
    text: "A água é captada e conduzida para o reservatório ou ponto de uso.",
  },
  {
    icon: MapPin,
    title: "O reservatório abastece a propriedade",
    text: "A água armazenada fica disponível para o consumo da fazenda ou residência.",
  },
];

const applications = [
  {
    title: "Áreas rurais e afastadas",
    description:
      "Ideal para propriedades onde a rede elétrica é limitada, distante ou de difícil acesso.",
  },
  {
    title: "Redução da conta de energia",
    description:
      "Aproveita a energia solar e reduz a dependência do fornecimento da rede elétrica.",
  },
  {
    title: "Abastecimento de reservatórios",
    description:
      "Enche caixas d'água e reservatórios durante o dia para uso ao longo do tempo.",
  },
  {
    title: "Operação automatizada",
    description:
      "O sistema funciona com o sol, sem necessidade de acionamento manual constante.",
  },
  {
    title: "Dessedentação e irrigação",
    description:
      "Leva água para bebedouros, hortas e diferentes pontos da propriedade.",
  },
  {
    title: "Dimensionamento sob medida",
    description:
      "O sistema é definido conforme a profundidade, a vazão e a necessidade de cada local.",
  },
];

export default function SolarPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Bombeamento solar", path }]} />
      <PageHero
        eyebrow="Bombeamento solar"
        title="A energia vem do sol. A água vem do poço."
        description="Utilize energia solar para alimentar sistemas de bombeamento e levar água para áreas onde o fornecimento elétrico é limitado ou distante."
        image={images.bombeamentoSolar}
      />

      {/* O que é */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="O que é"
                title="Bombeamento de água movido a energia solar"
                description="No bombeamento solar, painéis fotovoltaicos geram a energia que aciona a bomba do poço. É uma solução prática para levar água a locais onde puxar rede elétrica seria caro ou inviável."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "Funciona a partir da luz do sol, durante o dia",
                  "Reduz a dependência da rede elétrica",
                  "Indicado para propriedades rurais e áreas afastadas",
                  "Abastece reservatórios para uso contínuo",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface shadow-card">
              <Image
                src={images.bombeamentoSolar.src}
                alt={images.bombeamentoSolar.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Como funciona */}
      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Como funciona"
            title="Do sol ao reservatório, em quatro passos"
            align="center"
            className="mx-auto"
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, index) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="flex flex-col rounded-xl border border-line bg-white p-6 shadow-card"
                >
                  <span className="mb-4 inline-flex size-11 items-center justify-center rounded-lg bg-solar/20 text-solar-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="mb-1 text-xs font-semibold text-brand">
                    Passo {index + 1}
                  </span>
                  <h3 className="mb-2 font-heading text-base font-semibold uppercase tracking-wide text-navy">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <FeatureGrid
        eyebrow="Aplicações"
        title="Onde o bombeamento solar faz diferença"
        features={applications}
      />

      {/* Dimensionamento */}
      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="Para dimensionar corretamente"
                title="Alguns dados nos ajudam a indicar o sistema certo"
                description="Preencha o que você já souber. Com essas informações conseguimos avaliar melhor a solução ideal para a sua propriedade."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "Profundidade do poço",
                  "Distância até o ponto de uso",
                  "Altura do reservatório",
                  "Vazão desejada",
                  "Horas de operação",
                  "Local da instalação",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Notice>
                  O dimensionamento final depende da avaliação técnica das
                  condições do local. Os campos são apenas um ponto de partida.
                </Notice>
              </div>
            </div>
            <SolarSizingForm />
          </div>
        </Container>
      </section>

      <FinalCta
        title="Quer levar água para onde a energia não chega?"
        description="Avaliamos a viabilidade do bombeamento solar para a sua propriedade. Fale com a gente pelo WhatsApp."
        context="solar"
      />

      <JsonLd
        data={serviceSchema({
          name: "Sistemas de bombeamento solar",
          description:
            "Sistemas de bombeamento de água movidos a energia solar para propriedades rurais.",
          path,
        })}
      />
    </>
  );
}
