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
            ? "/logo/mc-locacoes-logo-branca.png"
            : "/logo/mc-locacoes-logo.png"
        }
        alt={site.name}
        width={142}
        height={160}
        priority={priority}
        className="h-16 w-auto shrink-0 xl:h-[4.5rem]"
      />
    </Link>
  );
}
