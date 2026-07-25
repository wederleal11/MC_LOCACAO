import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "dark" para fundos escuros (rodapé/hero), "default" para o cabeçalho branco */
  variant?: "default" | "dark";
  className?: string;
  priority?: boolean;
};

/**
 * Exibe a logomarca oficial da MC Locações e Serviços.
 *
 * O arquivo /public/logo/mc-locacoes-logo.svg é um PLACEHOLDER.
 * Substitua-o pela logomarca original (mesmo nome de arquivo) para
 * exibir a marca correta — sem alterar este componente.
 */
export function Logo({ variant = "default", className, priority }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — página inicial`}
      className={cn(
        "inline-flex shrink-0 items-center rounded-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
    >
      <Image
        src={
          variant === "dark"
            ? "/logo/mc-locacoes-logo-branca.svg"
            : "/logo/mc-locacoes-logo.svg"
        }
        alt={site.name}
        width={200}
        height={50}
        priority={priority}
        // A logo é um SVG (placeholder ou vetor final): não passa pelo
        // otimizador para evitar distorção e cache. Um SVG não se beneficia
        // da otimização de imagem.
        unoptimized
        className="h-11 w-auto shrink-0 xl:h-12"
      />
    </Link>
  );
}
