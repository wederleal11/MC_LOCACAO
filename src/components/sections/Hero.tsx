import Image from "next/image";
import { MessageCircle, ArrowDown, ShieldCheck, MapPin, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { images } from "@/data/images";
import { whatsappLink } from "@/lib/whatsapp";

const indicators = [
  { icon: ShieldCheck, label: "Atendimento especializado" },
  { icon: MapPin, label: "Soluções para áreas rurais e urbanas" },
  { icon: Wrench, label: "Venda, instalação e assistência" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      {/* Imagem de fundo real, com tratamento para leitura do texto.
          A foto tem o assunto (perfuratriz) e o sol à direita; o texto fica
          à esquerda, por isso o escurecimento é mais forte à esquerda e
          preserva o lado direito da imagem. */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] sm:object-[60%_center] lg:object-center"
        />
        {/* Véu base — mais forte no mobile (texto ocupa toda a largura) */}
        <div
          aria-hidden
          className="absolute inset-0 bg-navy/45 sm:bg-navy/30 lg:bg-transparent"
        />
        {/* Proteção horizontal do texto (esquerda) preservando a direita */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 via-45% to-transparent"
        />
        {/* Reforço inferior para os indicadores sobre a grama clara */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-navy/75 to-transparent to-60%"
        />
        {/* Leve escurecimento no topo, sob o cabeçalho */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-navy/25 to-transparent to-25%"
        />
      </div>

      <Container className="relative py-20 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <span className="size-2 rounded-full bg-solar" aria-hidden />
            {`Ituiutaba – MG e região`}
          </p>
          <h1 className="heading-condensed text-4xl text-white sm:text-5xl lg:text-6xl">
            Água para sua propriedade, com a{" "}
            <span className="text-solar">solução certa</span> do início ao fim.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Bombas submersas, perfuração e assistência em poços artesianos,
            hidrômetros e sistemas de bombeamento com energia solar em Ituiutaba
            e região.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href={whatsappLink("quote")}
              external
              variant="solar"
              size="lg"
            >
              <MessageCircle className="size-5" aria-hidden />
              Solicitar orçamento no WhatsApp
            </Button>
            <Button
              href="#solucoes"
              variant="outline-light"
              size="lg"
            >
              Conhecer nossas soluções
              <ArrowDown className="size-5" aria-hidden />
            </Button>
          </div>

          <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3">
            {indicators.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-2 text-sm font-medium text-white/90"
                >
                  <Icon className="size-5 shrink-0 text-solar" aria-hidden />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
