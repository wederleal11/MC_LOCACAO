import type { Metadata } from "next";
import { site } from "./site";
import { absoluteUrl } from "./utils";

export const metadataBase = new URL(site.url);

const defaultOgImage = {
  url: "/images/og-mc-locacoes.svg",
  width: 1200,
  height: 630,
  alt: `${site.name} — bombas, poços artesianos e bombeamento solar`,
};

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

/**
 * Gera Metadata consistente por página: title/description únicos,
 * canonical, Open Graph e Twitter Cards.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetaInput): Metadata {
  // O título curto: o template do layout ("%s | MC Locações e Serviços")
  // adiciona o sufixo automaticamente. Para Open Graph/Twitter, que não
  // usam template, montamos o título completo aqui.
  const fullTitle = `${title} | ${site.name}`;
  const url = absoluteUrl(path, site.url);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [defaultOgImage.url],
    },
  };
}

/* ----------------------------- JSON-LD ----------------------------- */

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: `+${site.phoneDigits}`,
    image: absoluteUrl(defaultOgImage.url, site.url),
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: site.geo.latitude,
        longitude: site.geo.longitude,
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: site.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:30",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "12:00",
      },
    ],
    knowsAbout: [
      "Bombas submersas",
      "Poços artesianos",
      "Bombeamento solar",
      "Hidrômetros",
      "Perfuração de poços",
      "Assistência técnica em poços",
    ],
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path, site.url),
    serviceType: input.name,
    provider: { "@id": `${site.url}/#business` },
    areaServed: {
      "@type": "City",
      name: `${site.city} – ${site.state}`,
    },
  };
}

export function faqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path, site.url),
    })),
  };
}
