import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import type { Product } from "@/types";
import { whatsappLink } from "@/lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 font-heading text-lg font-semibold uppercase tracking-wide text-navy">
          {product.name}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-muted">
          {product.description}
        </p>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand">
          Aplicações
        </p>
        <ul className="mb-5 flex-1 space-y-1.5">
          {product.applications.map((app) => (
            <li
              key={app}
              className="flex items-start gap-2 text-sm text-ink"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-solar-600" aria-hidden />
              {app}
            </li>
          ))}
        </ul>
        <a
          href={whatsappLink(product.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-brand hover:text-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <MessageCircle className="size-4" aria-hidden />
          Consultar disponibilidade
        </a>
      </div>
    </article>
  );
}
