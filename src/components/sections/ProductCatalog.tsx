"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/cards/ProductCard";
import { products, productCategories } from "@/data/products";
import { cn } from "@/lib/utils";

export function ProductCatalog() {
  const [active, setActive] = useState("todos");

  const filtered = useMemo(
    () =>
      active === "todos"
        ? products
        : products.filter((p) => p.category === active),
    [active],
  );

  return (
    <section className="bg-surface py-14 lg:py-20">
      <Container>
        {/* Filtros */}
        <div
          role="tablist"
          aria-label="Filtrar por categoria"
          className="mb-8 flex flex-wrap gap-2"
        >
          {productCategories.map((cat) => {
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActive(cat.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  isActive
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-muted hover:border-brand hover:text-brand",
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grade */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-10 text-center text-muted">
            Nenhum item nesta categoria no momento. Fale com a gente pelo
            WhatsApp para consultar disponibilidade.
          </p>
        )}
      </Container>
    </section>
  );
}
