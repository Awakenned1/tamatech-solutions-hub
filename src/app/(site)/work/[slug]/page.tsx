import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { categoryLabels } from "@/content/categories";
import { services } from "@/content/services";
import { FinalCta } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { BrowserFrame, JsonLd } from "@/components/ui/misc";
import { Container, Section } from "@/components/ui/section";
import { ProjectCard } from "@/components/work/project-card";
import { getProject, getProjects } from "@/lib/data/projects";
import { projectJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.client} case study`,
    description: `${project.title}. ${project.summary}.`,
    path: `/work/${project.slug}`,
    images: [{ url: project.cover, width: 1200, height: 750, alt: `${project.client} website` }],
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const all = await getProjects();
  const index = all.findIndex((p) => p.slug === project.slug);
  const next = all[(index + 1) % all.length];
  const more = all.filter((p) => p.slug !== project.slug).slice(0, 3);
  const division = services.find((s) => project.categories.includes(s.category));

  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <PageHero
        crumbs={[
          { name: "Our Work", path: "/work" },
          { name: project.client, path: `/work/${project.slug}` },
        ]}
        eyebrow={project.client}
        title={project.title}
        lead={project.summary}
      >
        {project.url && (
          <ButtonLink href={project.url} size="lg" variant="light">
            Visit live site <ArrowUpRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        )}
        <ButtonLink href="/start-project" size="lg" variant="outline-light" arrow>
          Start a similar project
        </ButtonLink>
      </PageHero>

      <section className="relative bg-midnight pb-10">
        <Container>
          <BrowserFrame
            src={project.cover}
            alt={`Screenshot of the ${project.client} website`}
            url={project.url}
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="relative -mb-32 sm:-mb-48"
          />
        </Container>
      </section>

      <Section className="pt-44 sm:pt-64">
        <div className="grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <dl className="divide-y divide-line rounded-2xl ring-1 ring-line">
              {[
                ["Client", project.client],
                ["Industry", project.industry],
                ["Services", project.services.join(", ")],
                ["Division", project.categories.map((c) => categoryLabels[c]).join(" · ")],
                ...(project.year ? [["Year", String(project.year)]] : []),
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 px-6 py-4 text-sm">
                  <dt className="text-muted">{k}</dt>
                  <dd className="col-span-2 font-medium text-ink">{v}</dd>
                </div>
              ))}
              {project.url && (
                <div className="px-6 py-4 text-sm">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-azure hover:underline"
                  >
                    {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </div>
              )}
            </dl>
          </aside>
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-semibold">Overview</h2>
            <div className="prose-tt mt-6">
              <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
                {project.overview}
              </ReactMarkdown>
            </div>
            {project.deliverables.length > 0 && (
              <>
                <h2 className="mt-14 text-3xl font-semibold">What we delivered</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 rounded-xl bg-surface px-4 py-3 text-ink/85">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-azure" />
                      {d}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {project.results && (
              <>
                <h2 className="mt-14 text-3xl font-semibold">Results</h2>
                <div className="prose-tt mt-6">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
                    {project.results}
                  </ReactMarkdown>
                </div>
              </>
            )}
            {project.gallery.length > 0 && (
              <div className="mt-14 grid gap-6">
                {project.gallery.map((src, i) => (
                  <BrowserFrame
                    key={src}
                    src={src}
                    alt={`${project.client} screen ${i + 2}`}
                    sizes="(min-width: 1024px) 66vw, 100vw"
                  />
                ))}
              </div>
            )}
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
              >
                <ArrowLeft aria-hidden="true" className="size-4" /> All work
              </Link>
              {next && next.slug !== project.slug && (
                <Link
                  href={`/work/${next.slug}`}
                  className="text-sm font-medium text-azure hover:underline"
                >
                  Next: {next.client} →
                </Link>
              )}
            </div>
          </div>
        </div>
      </Section>

      {more.length > 0 && (
        <Section tone="surface">
          <h2 className="text-3xl font-semibold">More work</h2>
          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Section>
      )}
      <FinalCta
        title="Want something like this?"
        lead={`We'd love to hear about your project${division ? `, and how ${division.name.toLowerCase()} can help` : ""}.`}
      />
    </>
  );
}
