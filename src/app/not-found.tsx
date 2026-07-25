import Link from "next/link";
import { Home, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { mainNav } from "@/data/navigation";
import { whatsappLink } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container className="text-center">
        <p className="heading-condensed text-7xl text-solar sm:text-8xl">404</p>
        <h1 className="mt-4 heading-condensed text-3xl text-navy sm:text-4xl">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted">
          A página que você procura pode ter sido movida ou não existe mais. Use
          os links abaixo ou fale com a gente pelo WhatsApp.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" variant="primary" size="lg">
            <Home className="size-5" aria-hidden />
            Voltar para o início
          </Button>
          <Button href={whatsappLink("general")} external variant="whatsapp" size="lg">
            <MessageCircle className="size-5" aria-hidden />
            Falar no WhatsApp
          </Button>
        </div>

        <nav aria-label="Páginas principais" className="mt-12">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-medium text-brand transition-colors hover:text-navy"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
