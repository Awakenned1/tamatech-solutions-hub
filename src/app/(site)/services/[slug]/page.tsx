import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { methodology } from "@/content/company";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { FinalCta } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/misc";
import { Section, SectionHeading } from "@/components/ui/section";
import { ProjectCard } from "@/components/work/project-card";
import { getProjectsByCategory } from "@/lib/data/projects";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  // The share image comes from ./opengraph-image.tsx.
  return pageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    shareTitle: `${service.name} | ${site.shortName}`,
    images: false,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = await getProjectsByCategory(service.category, 3);
  const others = services.filter((s) => s.slug !== service.slug);
  const isAi = service.slug === "ai-agents-automation";

  return (
    <>
      <JsonLd data={[serviceJsonLd(service), faqJsonLd(service.faqs)]} />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        eyebrow={service.name}
        title={service.tagline}
        lead={service.intro}
        aside={
          <div className="rounded-2xl bg-white/[0.04] p-7 ring-1 ring-white/10 backdrop-blur-sm">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-azure text-white">
              <Icon name={service.icon} className="size-6" />
            </span>
            <p className="mt-6 text-sm tracking-[0.14em] text-white/45 uppercase">
              What&apos;s included
            </p>
            <ul className="mt-4 space-y-2.5">
              {service.offerings.map((o) => (
                <li key={o.title} className="flex items-center gap-2.5 text-white/85">
                  <Check aria-hidden="true" className="size-4 shrink-0 text-azure-300" />
                  {o.title}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <ButtonLink
          href={`/start-project?service=${service.slug}`}
          size="lg"
          variant="accent"
          arrow
        >
          Start Your Project
        </ButtonLink>
        <ButtonLink href={isAi ? "/consultation" : "/contact"} size="lg" variant="outline-light">
          {isAi ? "Book an AI discovery call" : "Ask a question"}
        </ButtonLink>
      </PageHero>

      <Section>
        <SectionHeading
          eyebrow="What we deliver"
          title={`${service.shortName} services, end to end.`}
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
          {service.offerings.map((o) => (
            <div key={o.title} className="reveal bg-white p-8">
              <Icon name={o.icon} className="size-6 text-azure" />
              <h3 className="mt-5 text-lg font-semibold">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="dark" className="overflow-hidden">
        <div className="relative grid gap-12 lg:grid-cols-12">
          <SectionHeading
            tone="dark"
            className="lg:col-span-4"
            eyebrow="Benefits"
            title="Why it matters for your business."
          />
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {service.benefits.map((b) => (
              <li key={b.title} className="reveal border-t border-white/15 pt-6">
                <h3 className="text-xl font-semibold">{b.title}</h3>
                <p className="mt-2 text-white/65">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Use cases" title="Where clients put it to work." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.useCases.map((u, i) => (
            <div key={u.title} className="reveal rounded-2xl bg-white p-7 ring-1 ring-line">
              <p className="font-display text-sm text-azure">0{i + 1}</p>
              <h3 className="mt-5 text-lg font-semibold">{u.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{u.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Methodology"
          title="How we deliver it."
          lead="Our six-stage process, applied to this service."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line md:grid-cols-2 lg:grid-cols-3">
          {methodology.map((m, i) => (
            <li key={m.step} className="reveal bg-white p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-midnight font-display text-xs text-white">
                  {m.step}
                </span>
                <h3 className="text-lg font-semibold">{m.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{service.approach[i]}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Related work" title="Projects from this division." />
          <ButtonLink href="/work" variant="secondary" arrow className="self-start lg:self-auto">
            All work
          </ButtonLink>
        </div>
        {related.length ? (
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-2xl border border-dashed border-ink/15 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold">Case studies on the way</p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
              We publish case studies once clients have approved them. In the meantime, we&apos;re
              happy to walk you through relevant examples on a call.
            </p>
            <ButtonLink href="/contact" variant="secondary" className="mt-6">
              Ask for examples
            </ButtonLink>
          </div>
        )}
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-4" eyebrow="FAQs" title="Questions, answered." />
          <div className="lg:col-span-8">
            <Faq items={service.faqs} />
          </div>
        </div>
      </Section>

      <FinalCta
        title="Ready to get started?"
        lead={`Tell us what you need from ${service.name.toLowerCase()} and we'll come back within one business day with ideas and next steps. Any quotation is prepared and approved by our team.`}
      />

      <Section tone="surface" className="py-16 sm:py-20">
        <p className="font-display text-sm font-medium text-muted">Explore other services</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex items-center justify-between gap-3 rounded-xl bg-white p-5 ring-1 ring-line hover:ring-ink/20"
              >
                <span className="flex items-center gap-3">
                  <Icon name={s.icon} className="size-5 text-azure" />
                  <span className="font-medium">{s.name}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 text-ink/30 group-hover:text-azure"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
