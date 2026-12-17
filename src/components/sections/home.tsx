import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";
import avatar from "@/assets/bot-avatar.webp";
import { industries, methodology, packages, reasons } from "@/content/company";
import type { Post } from "@/content/posts";
import type { Project } from "@/content/projects";
import { services } from "@/content/services";
import { consultationCta, identity, primaryCta, site } from "@/content/site";
import type { Testimonial } from "@/lib/data/testimonials";
import { MascotTeam } from "@/components/sections/mascot";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { ProjectCard } from "@/components/work/project-card";
import { cn, formatDate, readingTime } from "@/lib/utils";

/* Brand promise: one statement, no paragraphs. On large screens three TamaBots stand to the
   right of it. They are part of the layout, so the section is only as tall as they need, and
   the statement is centred against them. */
export function BrandStatement() {
  return (
    <Section tone="surface" className="py-16 sm:py-20 lg:pt-0 lg:pb-12">
      <div className="lg:flex lg:items-center lg:gap-8">
        <div className="mx-auto max-w-4xl text-center lg:min-w-0 lg:flex-1">
          <Eyebrow>Who we are</Eyebrow>
          <p className="mt-6 font-display text-3xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-[2.75rem] lg:text-4xl">
            {identity.brandPromise}
          </p>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-azure hover:text-azure-600"
          >
            About TamaTech
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Out to the container edge (the artwork has empty space on its right). At xl the
            main one is 340px wide, as before. */}
        <MascotTeam className="pointer-events-none -mr-8 hidden w-[460px] shrink-0 lg:flex xl:w-[607px]" />
      </div>
    </Section>
  );
}

/* Services at a glance */
export function ServicesOverview() {
  return (
    <Section id="services">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="Services" title="What we do." />
        <ButtonLink href="/services" variant="secondary" arrow className="self-start sm:self-auto">
          All services
        </ButtonLink>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((s) => (
          <li key={s.slug} className="reveal">
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgb(5_25_58/0.35)]"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-navy-900 text-aqua-400">
                <Icon name={s.icon} className="size-6" />
              </span>
              <h3 className="mt-6 flex-1 text-lg leading-snug font-bold">{s.name}</h3>
              <ArrowRight
                aria-hidden="true"
                className="mt-6 size-5 text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-azure"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* Industries */
export function Industries() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Industries"
        title="Experience across the sectors that keep South Africa moving."
        lead="Every industry below is one we have delivered client work for."
      />
      <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((ind) => (
          <li key={ind.name} className="reveal bg-white p-7">
            <Icon name={ind.icon} className="size-6 text-azure" />
            <h3 className="mt-5 text-lg font-semibold">{ind.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{ind.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* Featured projects */
export function FeaturedWork({ projects }: { projects: Project[] }) {
  return (
    <Section tone="dark" className="bg-hero overflow-hidden">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading tone="dark" eyebrow="Portfolio" title="Our work." />
        <ButtonLink href="/work" variant="outline-light" arrow className="self-start sm:self-auto">
          View all work
        </ButtonLink>
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard
            key={p.slug}
            project={p}
            tone="dark"
            showTags={false}
            showSummary={false}
            className="reveal"
          />
        ))}
      </div>
    </Section>
  );
}

/* Six-stage methodology. `compact` shows the stages only, for the landing page. */
export function Methodology({
  tone = "white",
  compact = false,
}: {
  tone?: "white" | "surface";
  compact?: boolean;
}) {
  return (
    <Section tone={tone}>
      <SectionHeading
        eyebrow={compact ? "Process" : "How we work"}
        title={compact ? "How we work." : "A six-stage methodology, from first call to growth."}
        lead={
          compact
            ? undefined
            : "The same disciplined process runs through every project, whatever the size."
        }
      />
      <ol
        className={
          compact
            ? "mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6"
            : "mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6"
        }
      >
        {methodology.map((m) => (
          <li key={m.step} className="reveal relative">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-semibold text-aqua-400">
                {m.step}
              </span>
              <span aria-hidden="true" className="hidden h-px flex-1 bg-line lg:block" />
            </div>
            <h3 className="mt-5 text-xl font-bold">{m.title}</h3>
            {!compact && <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>}
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* Why choose TamaTech */
export function WhyUs() {
  return (
    <Section tone="surface">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Why TamaTech"
              title="Built to be the last tech partner you need to find."
            />
            <ButtonLink href="/about" variant="secondary" arrow className="mt-8">
              About us
            </ButtonLink>
          </div>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {reasons.map((r) => (
            <li key={r.title} className="reveal rounded-2xl bg-white p-7 ring-1 ring-line">
              <Icon name={r.icon} className="size-6 text-azure" />
              <h3 className="mt-5 text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* AI discovery consultation, as a slim banner */
export function AiBanner() {
  return (
    <section className="bg-white px-5 sm:px-8">
      <div className="reveal mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-3xl bg-surface p-8 ring-1 ring-line sm:flex-row sm:items-center sm:p-10">
        <Image
          src={avatar}
          alt=""
          sizes="64px"
          className="size-16 shrink-0 rounded-2xl bg-navy-900 object-cover"
        />
        <h2 className="flex-1 text-2xl font-bold">Where could AI help your business?</h2>
        <ButtonLink href={consultationCta.href} arrow>
          Book a free call
        </ButtonLink>
      </div>
    </section>
  );
}

/* Integrated packages */
export function Packages({ id, tone = "white" }: { id?: string; tone?: "white" | "surface" }) {
  return (
    <Section id={id} tone={tone}>
      <SectionHeading
        eyebrow="Integrated packages"
        title="Combine services. Move faster."
        lead="Packages bundle our divisions around a business goal. Each one is scoped and quoted after a free discovery call, so you only pay for what you need."
      />
      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {packages.map((p) => (
          <div
            key={p.slug}
            className={cn(
              "reveal flex flex-col rounded-2xl p-7 ring-1",
              p.highlight ? "bg-navy-900 text-white ring-navy-900" : "bg-white ring-line",
            )}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold">{p.name}</h3>
              {p.highlight && (
                <span className="rounded-full bg-aqua-400 px-2.5 py-1 text-xs font-semibold text-navy-900">
                  Recommended
                </span>
              )}
            </div>
            <p className={cn("mt-2 text-sm", p.highlight ? "text-white/65" : "text-muted")}>
              {p.forWho}
            </p>
            <ul
              className={cn(
                "mt-6 flex-1 space-y-3 border-t pt-6 text-sm",
                p.highlight ? "border-white/10" : "border-line",
              )}
            >
              {p.includes.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      p.highlight ? "text-aqua-400" : "text-azure",
                    )}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {p.services.map((slug) => {
                const s = services.find((x) => x.slug === slug)!;
                return (
                  <li
                    key={slug}
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs",
                      p.highlight ? "bg-white/10 text-white/70" : "bg-surface text-ink/65",
                    )}
                  >
                    {s.shortName}
                  </li>
                );
              })}
            </ul>
            <ButtonLink
              href={`/start-project?package=${encodeURIComponent(p.name)}`}
              variant={p.highlight ? "accent" : "secondary"}
              arrow
              className="mt-7"
            >
              Discuss {p.name}
            </ButtonLink>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="reveal group relative flex flex-col rounded-2xl bg-white p-7 ring-1 ring-line transition-shadow hover:shadow-[0_24px_60px_-30px_rgba(6,11,29,0.35)]">
      <p className="text-xs font-medium tracking-[0.14em] text-azure uppercase">{post.category}</p>
      <h3 className="mt-4 text-xl leading-snug font-semibold">
        <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
      <p className="mt-6 text-xs text-muted">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{" "}
        {readingTime(post.body)} min read
      </p>
    </article>
  );
}

/* Verified testimonials (hidden until verified ones exist) */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <Section>
      <SectionHeading eyebrow="Client voices" title="What our clients say." />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <figure
            key={t.id}
            className="reveal flex flex-col rounded-2xl bg-surface p-8 ring-1 ring-line"
          >
            <Quote aria-hidden="true" className="size-7 text-azure" />
            <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-line pt-5 text-sm">
              <span className="font-semibold text-ink">{t.authorName}</span>
              {(t.authorRole || t.company) && (
                <span className="block text-muted">
                  {[t.authorRole, t.company].filter(Boolean).join(", ")}
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

/* Final enquiry CTA */
export function FinalCta({
  title = "Ready to build what's next?",
  lead = "Tell us about your project. We'll reply within one business day.",
  minimal = false,
}: {
  title?: string;
  lead?: string;
  /** Title and buttons only, for the landing page. */
  minimal?: boolean;
}) {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 sm:py-24">
      <div className="bg-hero relative mx-auto max-w-7xl overflow-hidden rounded-3xl px-6 py-16 text-white sm:px-14 sm:py-20">
        <div className="relative grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-4xl leading-[1.05] font-bold sm:text-5xl">{title}</h2>
            {!minimal && <p className="mt-5 max-w-2xl text-lg text-white/70">{lead}</p>}
            <div className={cn("flex flex-col gap-3 sm:flex-row", minimal ? "mt-8" : "mt-10")}>
              <ButtonLink href={primaryCta.href} size="lg" variant="accent" arrow>
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={consultationCta.href} size="lg" variant="outline-light">
                {consultationCta.label}
              </ButtonLink>
            </div>
          </div>
          {!minimal && (
            <dl className="space-y-4 text-sm lg:col-span-4 lg:text-right">
              <div>
                <dt className="text-white/45">Email</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="font-display text-lg hover:text-azure-300"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-white/45">Phone</dt>
                <dd>
                  <a href={site.phoneHref} className="font-display text-lg hover:text-azure-300">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-white/45">WhatsApp</dt>
                <dd>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg hover:text-azure-300"
                  >
                    Chat with us
                  </a>
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
