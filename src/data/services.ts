import {
  Droplets,
  Drill,
  Wrench,
  Sun,
  Package,
  Gauge,
} from "lucide-react";
import type { Solution, ProcessStep } from "@/types";

/**
 * Soluções principais exibidas em cards na página inicial.
 */
export const solutions: Solution[] = [
  {
    slug: "bombas-submersas",
    title: "Bombas submersas",
    description:
      "Bombas para captação e elevação de água em poços, dimensionadas conforme profundidade, vazão e aplicação.",
    href: "/bombas-e-equipamentos",
    icon: Droplets,
    iconImage: "/icons/icon-bombas-submersas.webp",
    whatsapp: "pumps",
  },
  {
    slug: "perfuracao-de-pocos",
    title: "Perfuração de poços",
    description:
      "Avaliação e perfuração de poços artesianos com equipe e equipamentos adequados para cada propriedade.",
    href: "/pocos-artesianos",
    icon: Drill,
    iconImage: "/icons/icon-perfuracao-pocos.webp",
    whatsapp: "drilling",
  },
  {
    slug: "assistencia-em-pocos",
    title: "Assistência em poços artesianos",
    description:
      "Manutenção, verificação de falhas e substituição de bombas e componentes em sistemas existentes.",
    href: "/assistencia-tecnica",
    icon: Wrench,
    iconImage: "/icons/icon-assistencia-pocos.webp",
    whatsapp: "assistance",
  },
  {
    slug: "bombeamento-solar",
    title: "Bombeamento solar",
    description:
      "Sistemas de bombeamento alimentados por energia solar para áreas com fornecimento elétrico limitado.",
    href: "/bombeamento-solar",
    icon: Sun,
    iconImage: "/icons/icon-bombeamento-solar.webp",
    whatsapp: "solar",
  },
  {
    slug: "equipamentos-e-acessorios",
    title: "Equipamentos e acessórios",
    description:
      "Componentes, controladores e acessórios para instalação, reposição e manutenção do seu sistema.",
    href: "/bombas-e-equipamentos",
    icon: Package,
    iconImage: "/icons/icon-equipamentos.webp",
    whatsapp: "equipment",
  },
  {
    slug: "hidrometros",
    title: "Hidrômetros",
    description:
      "Venda e instalação de hidrômetros para medição e controle do consumo de água.",
    href: "/bombas-e-equipamentos#hidrometros",
    icon: Gauge,
    iconImage: "/icons/icon-hidrometros.webp",
    whatsapp: "hydrometer",
  },
];

/**
 * Etapas do atendimento (linha do tempo da home).
 */
export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Conte sua necessidade",
    description:
      "Você entra em contato pelo WhatsApp e descreve a situação da sua propriedade, poço ou sistema.",
    icon: Droplets,
  },
  {
    step: 2,
    title: "Avaliamos a melhor solução",
    description:
      "Analisamos as informações e, quando necessário, a viabilidade técnica para indicar o caminho certo.",
    icon: Wrench,
  },
  {
    step: 3,
    title: "Enviamos a orientação ou orçamento",
    description:
      "Você recebe a orientação técnica e o orçamento adequado à sua necessidade, sem compromisso.",
    icon: Gauge,
  },
  {
    step: 4,
    title: "Realizamos o fornecimento ou serviço",
    description:
      "Com o aceite, seguimos com o fornecimento do equipamento ou a execução do serviço combinado.",
    icon: Package,
  },
];

/**
 * Motivos para escolher a empresa (sem números inventados).
 */
export const reasons: { title: string; description: string }[] = [
  {
    title: "Atendimento direto e próximo",
    description:
      "Você fala diretamente com quem entende do assunto, sem intermediários e sem burocracia.",
  },
  {
    title: "Soluções para diferentes necessidades",
    description:
      "Bombas, poços, hidrômetros e bombeamento solar para propriedades rurais, residências e empresas.",
  },
  {
    title: "Conhecimento em poços e bombeamento",
    description:
      "Orientação técnica para captação, elevação e distribuição de água em diferentes cenários.",
  },
  {
    title: "Venda e assistência em um só lugar",
    description:
      "Do fornecimento do equipamento à manutenção do sistema, tudo com o mesmo parceiro.",
  },
  {
    title: "Atendimento para áreas rurais",
    description:
      "Experiência com as necessidades de fazendas e propriedades afastadas da rede elétrica.",
  },
  {
    title: "Suporte antes e depois da contratação",
    description:
      "Acompanhamento na escolha do equipamento e apoio após a instalação ou o serviço.",
  },
];
