"use client";

import { useState } from "react";
import { workFilters, type WorkCategory } from "@/content/categories";
import type { Project } from "@/content/projects";
import { ProjectCard } from "./project-card";
import { cn } from "@/lib/utils";

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<WorkCategory | "all">("all");
  const count = (c: WorkCategory) => projects.filter((p) => p.categories.includes(c)).length;
  const visible =
    filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  const options = [
    { value: "all" as const, label: "All work", n: projects.length },
    ...workFilters.map((f) => ({ ...f, n: count(f.value) })),
  ];

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = filter === o.value;
          const empty = o.n === 0;
          return (
            <button
              key={o.value}
              type="button"
              disabled={empty}
              aria-pressed={active}
              onClick={() => setFilter(o.value)}
              title={empty ? "Case studies coming soon" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-ink text-white"
                  : "bg-white text-ink ring-1 ring-line hover:ring-ink/25",
                empty && "cursor-not-allowed opacity-45 hover:ring-line",
              )}
            >
              {o.label}
              <span className={cn("text-xs", active ? "text-white/60" : "text-muted")}>
                {empty ? "soon" : o.n}
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>
      <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p, i) => (
          <ProjectCard key={p.slug} project={p} priority={i < 3} />
        ))}
      </div>
    </div>
  );
}
