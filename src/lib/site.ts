/**
 * Configuração central da MC Locações e Serviços.
 *
 * Para alterar telefone, WhatsApp, cidade ou URL do site,
 * edite apenas este arquivo — os valores se propagam para todo o site.
 */
export const site = {
  name: "MC Locações e Serviços",
  shortName: "MC Locações",
  legalName: "MC Locações e Serviços",
  description:
    "Bombas submersas, perfuração e assistência em poços artesianos, hidrômetros e sistemas de bombeamento com energia solar em Ituiutaba e região.",
  tagline:
    "Soluções em bombas, poços artesianos, equipamentos e bombeamento solar.",

  /** Telefone no formato de exibição */
  phoneDisplay: "(34) 9 9973-3499",
  /** Telefone com dígitos apenas (para tel:) */
  phoneDigits: "5534999733499",
  /** Número usado no link wa.me (com DDI 55) */
  whatsappNumber: "5534999733499",

  city: "Ituiutaba",
  state: "MG",
  stateName: "Minas Gerais",
  region: "Ituiutaba e região",
  location: "Ituiutaba – MG, Brasil",
  country: "BR",

  /** Coordenadas aproximadas de Ituiutaba – MG (ajuste com o endereço exato quando disponível) */
  geo: {
    latitude: -18.9741,
    longitude: -49.4649,
  },

  /**
   * Horário de atendimento — ajuste conforme a rotina real da empresa.
   */
  openingHours: [
    { days: "Segunda a Sexta", hours: "07h30 às 18h00" },
    { days: "Sábado", hours: "08h00 às 12h00" },
    { days: "Domingo", hours: "Fechado" },
  ],

  /** URL de produção — atualize após o deploy na Vercel */
  url: "https://www.mclocacoes.com.br",

  email: "",
} as const;

export type Site = typeof site;
