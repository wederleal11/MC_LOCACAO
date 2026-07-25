import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const withHome: Crumb[] = [{ name: "Início", path: "/" }, ...items];

  return (
    <nav aria-label="Trilha de navegação" className="border-b border-line bg-surface">
      <Container className="py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {withHome.map((crumb, index) => {
            const isLast = index === withHome.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight
                    aria-hidden
                    className="size-4 text-line"
                  />
                )}
                {isLast ? (
                  <span aria-current="page" className="font-medium text-ink">
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    href={crumb.path}
                    className="transition-colors hover:text-brand"
                  >
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
      <JsonLd data={breadcrumbSchema(withHome)} />
    </nav>
  );
}
