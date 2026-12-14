import Image from "next/image";
import Link from "next/link";
import logoDark from "@/assets/logo.webp";
import logoLight from "@/assets/logo-light.webp";
import { cn } from "@/lib/utils";

/** The TamaTech logo. `light` is the recoloured wordmark for dark backgrounds. */
export function Logo({
  variant = "light",
  size = "md",
  className,
  priority,
}: {
  variant?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label="TamaTech Business Solutions, home"
    >
      <Image
        src={variant === "light" ? logoLight : logoDark}
        alt="TamaTech Business Solutions"
        className={size === "lg" ? "h-11 w-auto sm:h-14" : "h-9 w-auto sm:h-10"}
        priority={priority}
        sizes={size === "lg" ? "200px" : "160px"}
      />
    </Link>
  );
}
