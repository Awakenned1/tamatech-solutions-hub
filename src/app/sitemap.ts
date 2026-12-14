import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { getPosts } from "@/lib/data/posts";
import { getProjects } from "@/lib/data/projects";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const page = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" | "yearly" = "monthly",
  ) => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/solutions", 0.8),
    page("/work", 0.8, "weekly"),
    ...projects.map((p) => page(`/work/${p.slug}`, 0.7)),
    page("/about", 0.7),
    page("/insights", 0.7, "weekly"),
    ...posts.map((p) => ({
      ...page(`/insights/${p.slug}`, 0.6),
      lastModified: new Date(p.publishedAt),
    })),
    page("/contact", 0.7),
    page("/start-project", 0.8),
    page("/consultation", 0.8),
    page("/privacy", 0.3, "yearly"),
  ];
}
