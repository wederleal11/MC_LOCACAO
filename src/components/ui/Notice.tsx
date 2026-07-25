import type { ReactNode } from "react";
import { Info } from "lucide-react";

/**
 * Aviso responsável — usado para observações técnicas honestas
 * (sem promessas absolutas).
 */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-solar/40 bg-solar/10 p-4 text-sm leading-relaxed text-ink">
      <Info className="mt-0.5 size-5 shrink-0 text-solar-600" aria-hidden />
      <p>{children}</p>
    </div>
  );
}
