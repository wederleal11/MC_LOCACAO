import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Solution } from "@/types";

export function SolutionCard({ solution }: { solution: Solution }) {
  const Icon = solution.icon;
  return (
    <Link
      href={solution.href}
      className="group relative flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:hover:translate-y-0"
    >
      <span className="mb-5 inline-flex size-14 items-center justify-center rounded-lg bg-navy">
        {solution.iconImage ? (
          <Image
            src={solution.iconImage}
            alt=""
            width={96}
            height={96}
            className="size-10"
          />
        ) : (
          <Icon className="size-7 text-white" aria-hidden />
        )}
      </span>
      <h3 className="mb-2 font-heading text-xl font-semibold uppercase tracking-wide text-navy">
        {solution.title}
      </h3>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">
        {solution.description}
      </p>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
        Saiba mais
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden
        />
      </span>
    </Link>
  );
}
