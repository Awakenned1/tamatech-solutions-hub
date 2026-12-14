import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

/**
 * primary: navy pill for light backgrounds.
 * accent: logo-teal pill with navy text for dark backgrounds (the hero call to action).
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-navy-900 text-white shadow-[0_8px_24px_-12px_rgb(5_25_58/0.6)] hover:bg-navy-800 focus-visible:outline-azure",
  accent:
    "bg-aqua-400 font-semibold text-navy-900 shadow-glow hover:bg-aqua-300 focus-visible:outline-white",
  secondary:
    "border border-line bg-white text-ink hover:border-ink/25 hover:bg-surface focus-visible:outline-azure",
  ghost: "text-ink hover:bg-surface",
  light: "bg-white text-navy-900 hover:bg-azure-50 focus-visible:outline-white",
  "outline-light":
    "border border-white/25 text-white hover:border-white/50 hover:bg-white/5 focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function ButtonLink({
  href,
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & { href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  const external = /^https?:\/\//.test(href);
  return (
    <Link
      href={href}
      className={buttonClass(variant, size, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}

export function Button({
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </button>
  );
}
