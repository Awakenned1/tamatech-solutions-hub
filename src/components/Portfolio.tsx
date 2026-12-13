import {
  ArrowUpRight,
  Code2,
  FileBadge,
  Globe,
  Megaphone,
  ShieldCheck,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  Website: Globe,
  Software: Code2,
  "E-Commerce": ShoppingCart,
  Marketing: Megaphone,
  Registration: FileBadge,
  Compliance: ShieldCheck,
};

export function Portfolio() {
  if (projects.length === 0) return null;

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 bg-surface-elevated border-y border-border"
    >
      <div className="mx-auto max-w-7xl px-6">
        <span className="text-xs uppercase tracking-[0.2em] text-brand-sky font-semibold">
          Our work
        </span>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
          Projects we've <span className="text-gradient-brand">delivered</span>.
        </h2>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <li key={project.client}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { client, summary, category, image, url } = project;
  const Icon = categoryIcons[category];

  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-hero">
        {image ? (
          <img
            src={image}
            alt={`${client} website`}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-teal">
            <Icon className="h-10 w-10" aria-hidden />
          </div>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-brand-deep backdrop-blur">
          <Icon className="h-3.5 w-3.5" aria-hidden />
          {category}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 p-5">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold text-foreground">{client}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{summary}</p>
        </div>
        {url && (
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-brand-mid transition-colors group-hover:bg-brand-deep group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        )}
      </div>
    </>
  );

  const cardClass =
    "group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-sky/40 hover:shadow-elevated";

  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${client}: ${summary} (opens in a new tab)`}
      className={`${cardClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
    >
      {body}
    </a>
  ) : (
    <article className={cardClass}>{body}</article>
  );
}
