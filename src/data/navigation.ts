import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Bombas e equipamentos", href: "/bombas-e-equipamentos" },
  { label: "Poços artesianos", href: "/pocos-artesianos" },
  { label: "Bombeamento solar", href: "/bombeamento-solar" },
  { label: "Assistência", href: "/assistencia-tecnica" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

export const footerServices: NavItem[] = [
  { label: "Bombas submersas", href: "/bombas-e-equipamentos" },
  { label: "Perfuração de poços", href: "/pocos-artesianos" },
  { label: "Assistência em poços", href: "/assistencia-tecnica" },
  { label: "Bombeamento solar", href: "/bombeamento-solar" },
  { label: "Hidrômetros", href: "/bombas-e-equipamentos#hidrometros" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Sobre a empresa", href: "/sobre" },
  { label: "Contato e orçamento", href: "/contato" },
  { label: "Política de privacidade", href: "/politica-de-privacidade" },
];
