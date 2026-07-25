import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

const path = "/politica-de-privacidade";

export const metadata: Metadata = pageMetadata({
  title: "Política de privacidade",
  description:
    "Como a MC Locações e Serviços trata as informações enviadas por meio deste site.",
  path,
});

export default function PrivacidadePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Política de privacidade", path }]} />
      <PageHero
        eyebrow="Transparência"
        title="Política de privacidade"
        description="Esta página explica, de forma simples, como as informações enviadas por meio deste site são tratadas."
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-muted [&_h2]:mb-3 [&_h2]:mt-2 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:uppercase [&_h2]:tracking-wide [&_h2]:text-navy [&_p]:mb-3">
            <div>
              <h2>Informações que você envia</h2>
              <p>
                Este site funciona como um catálogo institucional e canal de
                contato. Os formulários disponíveis (como o de orçamento) não
                armazenam dados em nenhum banco de dados deste site: ao enviar,
                as informações preenchidas são organizadas em uma mensagem e
                abertas diretamente no WhatsApp da {site.name}, para que você
                mesmo confirme o envio.
              </p>
            </div>

            <div>
              <h2>Uso das informações</h2>
              <p>
                As informações compartilhadas por você — como nome, telefone,
                cidade e a descrição da sua necessidade — são utilizadas apenas
                para responder ao seu contato, elaborar orçamentos e prestar o
                atendimento solicitado.
              </p>
            </div>

            <div>
              <h2>WhatsApp e comunicação</h2>
              <p>
                Ao optar por falar conosco pelo WhatsApp, a conversa passa a ser
                regida também pelos termos e pela política de privacidade do
                próprio aplicativo. Recomendamos que você compartilhe apenas as
                informações necessárias para o atendimento.
              </p>
            </div>

            <div>
              <h2>Cookies e dados de navegação</h2>
              <p>
                Este site pode utilizar recursos técnicos essenciais ao seu
                funcionamento e, eventualmente, dados básicos de navegação para
                fins de desempenho. Não utilizamos este site para criar perfis
                comerciais a seu respeito.
              </p>
            </div>

            <div>
              <h2>Seus direitos</h2>
              <p>
                Você pode solicitar informações sobre os dados que compartilhou
                conosco durante o atendimento, bem como pedir a correção ou a
                exclusão dessas informações. Para isso, basta entrar em contato
                pelos nossos canais.
              </p>
            </div>

            <div>
              <h2>Contato</h2>
              <p>
                Em caso de dúvidas sobre esta política, fale com a {site.name}{" "}
                pelo WhatsApp{" "}
                <a
                  href={whatsappLink("general")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline underline-offset-2 hover:text-navy"
                >
                  {site.phoneDisplay}
                </a>
                . Atendemos {site.location}.
              </p>
            </div>

            <p className="border-t border-line pt-6 text-sm">
              Esta política pode ser atualizada periodicamente. Recomendamos
              revisá-la sempre que utilizar os nossos canais de contato.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
