import "server-only";
import { unstable_cache } from "next/cache";
import { seedProjects, type Project } from "@/content/projects";
import type { WorkCategory } from "@/content/categories";
import { createPublicClient } from "@/lib/supabase/public";

type ProjectRow = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  categories: string[] | null;
  industry: string | null;
  services: string[] | null;
  overview: string | null;
  deliverables: string[] | null;
  results: string | null;
  url: string | null;
  cover_image: string | null;
  gallery: string[] | null;
  year: number | null;
  featured: boolean;
  sort_order: number;
};

function fromRow(row: ProjectRow): Project {
  return {
    slug: row.slug,
    client: row.client,
    title: row.title,
    summary: row.summary,
    categories: (row.categories ?? []) as WorkCategory[],
    industry: row.industry ?? "",
    services: row.services ?? [],
    overview: row.overview ?? "",
    deliverables: row.deliverables ?? [],
    results: row.results?.trim() ? row.results : null,
    url: row.url,
    cover: row.cover_image ?? "/work/placeholder.webp",
    gallery: row.gallery ?? [],
    year: row.year,
    featured: row.featured,
    sortOrder: row.sort_order,
  };
}

const loadProjects = unstable_cache(
  async (): Promise<Project[] | null> => {
    const supabase = createPublicClient();
    if (!supabase) return null;
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error || !data?.length) return null;
    return (data as ProjectRow[]).map(fromRow);
  },
  ["projects:published"],
  { tags: ["projects"], revalidate: 3600 },
);

/** Published projects from Supabase, or the seed portfolio if the database is not ready. */
export async function getProjects(): Promise<Project[]> {
  try {
    return (await loadProjects()) ?? seedProjects;
  } catch {
    return seedProjects;
  }
}

export async function getProject(slug: string) {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProjects(limit = 3) {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured);
  return (featured.length ? featured : projects).slice(0, limit);
}

export async function getProjectsByCategory(category: WorkCategory, limit = 3) {
  const projects = await getProjects();
  return projects.filter((p) => p.categories.includes(category)).slice(0, limit);
}
