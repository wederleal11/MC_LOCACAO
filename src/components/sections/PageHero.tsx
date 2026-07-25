import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { ImageAsset } from "@/data/images";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: ImageAsset;
  children?: ReactNode;
};

/**
 * Hero padrão das páginas internas — fundo azul-marinho com imagem opcional.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {image && (
        <div className="absolute inset-0 -z-10">
          <Image
            src={image.src}
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/60" />
        </div>
      )}

      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-solar">
              <span aria-hidden className="h-0.5 w-6 bg-solar" />
              {eyebrow}
            </p>
          )}
          <h1 className="heading-condensed text-3xl text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
