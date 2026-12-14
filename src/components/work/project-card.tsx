import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels } from "@/content/categories";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  priority,
  tone = "light",
  showTags = true,
  showSummary = true,
  className,
}: {
  project: Project;
  priority?: boolean;
  tone?: "light" | "dark";
  showTags?: boolean;
  showSummary?: boolean;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <article className={cn("group relative", className)}>
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden rounded-2xl ring-1",
          dark ? "bg-navy-800 ring-white/10" : "bg-surface ring-line",
        )}
      >
        <Image
          src={project.cover}
          alt={`${project.client} website`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className={cn("text-lg font-semibold", dark ? "text-white" : "text-ink")}>
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
              {project.client}
            </Link>
          </h3>
          {showSummary && (
            <p className={cn("mt-1 text-sm", dark ? "text-white/60" : "text-muted")}>
              {project.summary}
            </p>
          )}
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full ring-1 transition-colors",
            dark
              ? "text-white ring-white/20 group-hover:bg-white group-hover:text-midnight"
              : "text-ink ring-line group-hover:bg-ink group-hover:text-white",
          )}
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      {showTags && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <li
              key={c}
              className={cn(
                "rounded-full px-2.5 py-0.5 text-xs",
                dark
                  ? "bg-white/10 text-white/70"
                  : "bg-surface text-ink/65 ring-1 ring-line ring-inset",
              )}
            >
              {categoryLabels[c]}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
