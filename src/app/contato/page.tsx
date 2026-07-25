import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { phoneUrl, whatsappLink } from "@/lib/whatsapp";

const path = "/contato";

export const metadata: Metadata = pageMetadata({
  title: "Contato e orçamento",
  description:
    "Fale com a MC Locações e Serviços em Ituiutaba – MG. Telefone e WhatsApp (34) 9 9973-3499. Solicite orçamento de bombas, poços artesianos, hidrômetros e bombeamento solar.",
  path,
});

export default function ContatoPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contato", path }]} />
      <PageHero
        eyebrow="Contato e orçamento"
        title="Fale com a MC Locações e Serviços"
        description="Descreva sua necessidade e receba orientação e orçamento. O formulário monta a mensagem e abre o WhatsApp automaticamente."
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Informações */}
            <div>
              <SectionHeading
                eyebrow="Canais de atendimento"
                title="Estamos por perto para ajudar"
                description="Prefere falar direto? Use o WhatsApp ou ligue. Se preferir, preencha o formulário ao lado."
              />

              <ul className="mt-8 space-y-4">
                <li>
                  <a
                    href={whatsappLink("general")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-card transition-colors hover:border-brand"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#128C4A]">
                      <MessageCircle className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                        WhatsApp
                      </span>
                      <span className="block font-semibold text-navy">
                        {site.phoneDisplay}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={phoneUrl}
                    className="flex items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-card transition-colors hover:border-brand"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-100 text-brand">
                      <Phone className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                        Telefone
                      </span>
                      <span className="block font-semibold text-navy">
                        {site.phoneDisplay}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-card">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-100 text-brand">
                    <MapPin className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Localização
                    </span>
                    <span className="block font-semibold text-navy">
                      {site.location}
                    </span>
                  </span>
                </li>
              </ul>

              {/* Horário */}
              <div className="mt-6 rounded-xl border border-line bg-surface p-5">
                <h3 className="mb-3 flex items-center gap-2 font-heading text-base font-semibold uppercase tracking-wide text-navy">
                  <Clock className="size-5 text-brand" aria-hidden />
                  Horário de atendimento
                </h3>
                <dl className="space-y-1.5 text-sm">
                  {site.openingHours.map((entry) => (
                    <div key={entry.days} className="flex justify-between gap-4">
                      <dt className="text-muted">{entry.days}</dt>
                      <dd className="font-medium text-ink">{entry.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Mapa (preparado para endereço) */}
              <div className="mt-6">
                <h3 className="mb-3 font-heading text-base font-semibold uppercase tracking-wide text-navy">
                  Onde atuamos
                </h3>
                <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-line bg-surface text-center text-sm text-muted">
                  <span className="max-w-xs px-4">
                    <MapPin className="mx-auto mb-2 size-6 text-brand" aria-hidden />
                    Atendimento em {site.city} – {site.state}. O mapa com o
                    endereço exato pode ser adicionado aqui posteriormente.
                  </span>
                </div>
              </div>
            </div>

            {/* Formulário */}
            <div>
              <h2 className="mb-4 font-heading text-2xl font-semibold uppercase tracking-wide text-navy">
                Solicite seu orçamento
              </h2>
              <QuoteForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
