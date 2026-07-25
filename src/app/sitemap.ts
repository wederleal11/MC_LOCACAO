import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/bombas-e-equipamentos", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/pocos-artesianos", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/bombeamento-solar", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/assistencia-tecnica", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/sobre", priority: 0.6, changeFrequency: "yearly" as const },
  { path: "/contato", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/politica-de-privacidade", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${site.url}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
