"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

type FaqAccordionProps = {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  background?: "white" | "surface";
};

export function FaqAccordion({
  items,
  eyebrow = "Perguntas frequentes",
  title = "Dúvidas comuns sobre bombas, poços e bombeamento",
  description,
  background = "surface",
}: FaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className={cn(
        "py-16 lg:py-24",
        background === "surface" ? "bg-surface" : "bg-white",
      )}
    >
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          align="center"
          className="mx-auto"
        />
        <ul className="mx-auto mt-10 max-w-3xl divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <li key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-surface focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="font-heading text-lg font-semibold text-navy">
                      {item.question}
                    </span>
                    <span
                      aria-hidden
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-100 text-brand"
                    >
                      {isOpen ? (
                        <Minus className="size-5" />
                      ) : (
                        <Plus className="size-5" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-sm leading-relaxed text-muted"
                >
                  {item.answer}
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
