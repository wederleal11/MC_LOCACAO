import Image from "next/image";
import { Sun, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { images } from "@/data/images";
import { whatsappLink } from "@/lib/whatsapp";

const benefits = [
  "Redução da dependência da rede elétrica",
  "Solução adequada para áreas rurais",
  "Operação automatizada",
  "Aproveitamento da energia solar",
  "Dimensionamento de acordo com a necessidade",
];

export function SolarSection() {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-16 text-white lg:py-24">
      <div className="absolute inset-0 -z-10 opacity-25">
        <Image
          src={images.bombeamentoSolar.src}
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/70" />
      </div>

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-solar">
              <Sun className="size-5" aria-hidden />
              Bombeamento solar
            </p>
            <h2 className="heading-condensed text-3xl text-white sm:text-4xl lg:text-[2.75rem]">
              A energia vem do sol.{" "}
              <span className="text-solar">A água vem do poço.</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
              Utilize energia solar para alimentar sistemas de bombeamento e
              levar água para áreas onde o fornecimento elétrico é limitado ou
              distante.
            </p>
            <div className="mt-8">
              <Button href={whatsappLink("solar")} external variant="solar" size="lg">
                <MessageCircle className="size-5" aria-hidden />
                Quero avaliar o bombeamento solar
              </Button>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-medium text-white/90 backdrop-blur-sm"
              >
                <span className="size-2 shrink-0 rounded-full bg-solar" aria-hidden />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
