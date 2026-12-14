import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/section";
import { JsonLd } from "@/components/ui/misc";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { cn } from "@/lib/utils";

type Crumb = { name: string; path: string };

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  crumbs: Crumb[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className={cn("bg-hero relative overflow-hidden text-white", className)}>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <Container className="relative pt-10 pb-16 sm:pt-12 sm:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/50">
            {trail.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden="true" className="size-3" />}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="text-white/80">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-white">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={cn("mt-12 grid gap-12", aside && "lg:grid-cols-12 lg:items-end")}>
          <div className={cn(aside ? "lg:col-span-7" : "max-w-4xl")}>
            {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
            <h1 className="mt-5 animate-fade-up text-4xl leading-[1.04] font-bold sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {lead && (
              <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-white/65 [animation-delay:100ms]">
                {lead}
              </p>
            )}
            {children && (
              <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:180ms] sm:flex-row">
                {children}
              </div>
            )}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
