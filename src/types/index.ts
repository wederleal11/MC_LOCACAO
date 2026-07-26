import type { LucideIcon } from "lucide-react";
import type { WhatsappContext } from "@/lib/whatsapp";

export type NavItem = {
  label: string;
  href: string;
};

export type Solution = {
  slug: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  iconImage?: string;
  whatsapp: WhatsappContext;
};

export type ProductCategory = {
  id: string;
  label: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  applications: string[];
  image: string;
  imageAlt: string;
  whatsapp: WhatsappContext;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};
