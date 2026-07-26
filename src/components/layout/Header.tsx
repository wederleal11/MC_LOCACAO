"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { mainNav } from "@/data/navigation";
import { site } from "@/lib/site";
import { phoneUrl, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu ao trocar de rota (sincroniza a UI com a navegação)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  // Bloqueia o scroll do body com o menu mobile aberto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-shadow duration-200",
        scrolled
          ? "border-line bg-white shadow-header"
          : "border-transparent bg-white",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-[90rem] items-center justify-between gap-4 px-5 lg:h-24 lg:px-8 xl:gap-8">
        <Logo priority />

        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "text-navy"
                      : "text-muted hover:text-navy",
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span
                      aria-hidden
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-solar"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={phoneUrl}
            className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold text-navy transition-colors hover:text-brand 2xl:flex"
          >
            <Phone className="size-4 shrink-0 text-brand" aria-hidden />
            {site.phoneDisplay}
          </a>
          <Button
            href={whatsappLink("quote")}
            external
            variant="solar"
            className="whitespace-nowrap"
          >
            Solicitar orçamento
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="inline-flex size-11 items-center justify-center rounded-lg border border-line text-navy transition-colors hover:bg-surface focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent xl:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="xl:hidden"
      >
        <div className="border-t border-line bg-white">
          <Container className="flex flex-col gap-1 py-4">
            <nav aria-label="Navegação principal (mobile)">
              <ul className="flex flex-col">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "block rounded-lg px-3 py-3 text-base font-medium transition-colors",
                        isActive(item.href)
                          ? "bg-accent-100 text-navy"
                          : "text-ink hover:bg-surface",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-4">
              <Button
                href={whatsappLink("quote")}
                external
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle className="size-5" aria-hidden />
                Solicitar orçamento no WhatsApp
              </Button>
              <Button href={phoneUrl} external variant="outline" size="lg">
                <Phone className="size-5" aria-hidden />
                Ligar {site.phoneDisplay}
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
