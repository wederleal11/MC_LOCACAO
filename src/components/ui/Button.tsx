import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant =
  | "primary"
  | "solar"
  | "whatsapp"
  | "outline"
  | "outline-light"
  | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-navy text-white hover:bg-navy-800 focus-visible:outline-accent",
  solar:
    "bg-solar text-navy hover:bg-solar-600 focus-visible:outline-navy",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1FB855] focus-visible:outline-navy",
  outline:
    "border border-line bg-white text-navy hover:border-brand hover:text-brand focus-visible:outline-accent",
  "outline-light":
    "border border-white/60 bg-transparent text-white hover:bg-white/10 focus-visible:outline-white",
  ghost:
    "bg-transparent text-brand hover:text-navy focus-visible:outline-accent",
};

const sizes: Record<Size, string> = {
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = CommonProps & {
  href: string;
  /** true para links externos (WhatsApp, tel) que abrem em nova aba */
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href">;

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } =
      rest as ButtonAsLink;
    const isExternal =
      external ?? (href.startsWith("http") || href.startsWith("tel:"));

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("tel:") ? undefined : "_blank"}
          rel={href.startsWith("tel:") ? undefined : "noopener noreferrer"}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}
