import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { WorkGrid } from "@/components/work/work-grid";
import { getProjects } from "@/lib/data/projects";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Websites & Software Projects",
  description:
    "Websites, web applications and platforms designed and built by TamaTech for clients across South Africa.",
  path: "/work",
});

export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Our Work", path: "/work" }]}
        eyebrow="Our work"
        title="Live projects for real clients."
        lead="Every project here is live and was designed and built by our team. Filter by division to see what we've delivered."
      />
      <Section>
        <h2 className="sr-only">All projects</h2>
        <WorkGrid projects={projects} />
      </Section>
      <FinalCta title="Your project could be next." />
    </>
  );
}
