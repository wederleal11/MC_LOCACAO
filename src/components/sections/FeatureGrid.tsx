import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Feature = { title: string; description: string };

type FeatureGridProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  features: Feature[];
  columns?: 2 | 3;
  background?: "white" | "surface";
};

export function FeatureGrid({
  eyebrow,
  title,
  description,
  features,
  columns = 3,
  background = "white",
}: FeatureGridProps) {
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
        />
        <div
          className={cn(
            "mt-10 grid gap-5 sm:grid-cols-2",
            columns === 3 && "lg:grid-cols-3",
          )}
        >
          {features.map((feature, index) => (
            <Reveal
              key={feature.title}
              delay={index * 50}
              className="flex h-full gap-4 rounded-xl border border-line bg-white p-6 shadow-card"
            >
              <CheckCircle2 className="size-6 shrink-0 text-brand" aria-hidden />
              <div>
                <h3 className="mb-1.5 font-heading text-lg font-semibold uppercase tracking-wide text-navy">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
