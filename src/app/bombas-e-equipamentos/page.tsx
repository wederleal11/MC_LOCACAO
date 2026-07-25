import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { images } from "@/data/images";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { MessageCircle } from "lucide-react";

const path = "/bombas-e-equipamentos";

export const metadata: Metadata = pageMetadata({
  title: "Bombas submersas e equipamentos",
  description:
    "Bombas submersas, bombas para poços, equipamentos de bombeamento, hidrômetros, controladores e acessórios em Ituiutaba e região. Consulte disponibilidade pelo WhatsApp.",
  path,
});

export default function BombasPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Bombas e equipamentos", path }]} />
      <PageHero
        eyebrow="Catálogo institucional"
        title="Bombas submersas e equipamentos para captação de água"
        description="Um catálogo de soluções para diferentes profundidades, vazões e aplicações. Sem preços fixos: a indicação ideal depende da avaliação de cada instalação."
        image={images.bombasSubmersas}
      >
        <Button href={whatsappLink("pumps")} external variant="solar" size="lg">
          <MessageCircle className="size-5" aria-hidden />
          Consultar uma bomba
        </Button>
      </PageHero>

      <ProductCatalog />

      <section id="hidrometros" className="scroll-mt-24 bg-white py-4">
        <Container>
          <Notice>
            A indicação do equipamento ideal depende da profundidade, vazão,
            distância, aplicação e características da instalação. Fale com a
            gente pelo WhatsApp e receba a orientação adequada para o seu caso.
          </Notice>
        </Container>
      </section>

      <FinalCta
        title="Não sabe qual equipamento escolher?"
        description="Envie os dados da sua instalação pelo WhatsApp e ajudamos você a encontrar a bomba ou o equipamento adequado."
        context="equipment"
      />

      <JsonLd
        data={serviceSchema({
          name: "Venda de bombas submersas e equipamentos",
          description:
            "Bombas submersas, bombas para poços, equipamentos de bombeamento, hidrômetros, controladores e acessórios.",
          path,
        })}
      />
    </>
  );
}
