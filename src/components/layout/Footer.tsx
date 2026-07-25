import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { phoneUrl, whatsappLink } from "@/lib/whatsapp";
import {
  footerQuickLinks,
  footerServices,
} from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white/80">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca + descrição */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={`${site.name} — página inicial`}
              className="mb-4 inline-flex items-center rounded-lg bg-white/95 px-3 py-2"
            >
              {/* Placeholder da logo — substitua o arquivo em /public/logo */}
              <Image
                src="/logo/mc-locacoes-logo.svg"
                alt={site.name}
                width={196}
                height={50}
                unoptimized
                className="h-11 w-auto shrink-0"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/70">
              {site.name} — {site.tagline}
            </p>
          </div>

          {/* Links rápidos */}
          <nav aria-label="Links rápidos">
            <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Navegação
            </h2>
            <ul className="space-y-2.5 text-sm">
              {footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-solar"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Serviços */}
          <nav aria-label="Serviços">
            <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Soluções
            </h2>
            <ul className="space-y-2.5 text-sm">
              {footerServices.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-solar"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h2 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contato
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={whatsappLink("general")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-solar"
                >
                  <MessageCircle className="mt-0.5 size-4 shrink-0 text-solar" aria-hidden />
                  <span>WhatsApp {site.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={phoneUrl}
                  className="flex items-start gap-2.5 transition-colors hover:text-solar"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-solar" aria-hidden />
                  <span>{site.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-solar" aria-hidden />
                <span>{site.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-solar" aria-hidden />
                <span>
                  {site.openingHours[0].days}: {site.openingHours[0].hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <Link
            href="/politica-de-privacidade"
            className="transition-colors hover:text-solar"
          >
            Política de privacidade
          </Link>
        </div>
      </Container>
    </footer>
  );
}
