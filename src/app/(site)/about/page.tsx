import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { coreValues } from "@/content/company";
import { services } from "@/content/services";
import { identity, site } from "@/content/site";
import { FinalCta, Methodology, WhyUs } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Technology Company in Sandton",
  description: `${identity.brandPromise} A Sandton team for software, marketing, AI, design and compliance.`,
  path: "/about",
});

const statements = [
  { label: "Our Mission", text: identity.mission },
  { label: "Our Vision", text: identity.vision },
  { label: "Our Purpose", text: identity.purpose },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About Us", path: "/about" }]}
        eyebrow="About TamaTech"
        title={
          <>
            We turn ambitious ideas into{" "}
            <span className="text-gradient-brand">intelligent solutions.</span>
          </>
        }
        lead="TamaTech Business Solutions is a technology company based in Gauteng, South Africa. We combine software engineering, digital marketing, AI, design and business compliance in one accountable team."
      >
        <ButtonLink href="/work" size="lg" variant="accent" arrow>
          See our work
        </ButtonLink>
        <ButtonLink href="/contact" size="lg" variant="outline-light">
          Contact us
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-5"
            eyebrow="Why we exist"
            title="Growth shouldn't need five different suppliers."
          />
          <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7 lg:pt-10">
            <p>
              Growing a business today means getting a lot right at once: a registered, compliant
              company; a brand people trust; a website and systems that work; marketing that brings
              in customers; and, increasingly, AI that takes on the repetitive work.
            </p>
            <p>
              Most businesses end up coordinating separate developers, agencies, designers and
              consultants. Things fall between the gaps. We built TamaTech so that one team can take
              responsibility for the whole journey, with one process and one point of contact.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {statements.map((s, i) => (
            <div
              key={s.label}
              className={
                i === 0
                  ? "reveal rounded-2xl bg-navy-900 p-8 text-white sm:p-10"
                  : "reveal rounded-2xl bg-surface p-8 ring-1 ring-line sm:p-10"
              }
            >
              <Eyebrow tone={i === 0 ? "dark" : "light"}>{s.label}</Eyebrow>
              <p
                className={
                  i === 0
                    ? "mt-6 text-xl leading-snug font-medium"
                    : "mt-6 text-xl leading-snug font-medium text-ink"
                }
              >
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-hero relative overflow-hidden py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Eyebrow tone="dark" className="justify-center">
            Our Brand Promise
          </Eyebrow>
          <p className="mt-6 font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
            We turn ambitious ideas into{" "}
            <span className="text-gradient-brand">intelligent solutions</span> that deliver real
            business impact.
          </p>
          <p className="mt-8 text-sm font-semibold tracking-[0.2em] text-white/55 uppercase">
            {site.slogan}
          </p>
        </div>
      </section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="Our Core Values"
          title="What we stand for."
          lead="Seven values guide how we build, how we advise and how we work with every client."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((v) => (
            <li key={v.name} className="reveal rounded-2xl bg-white p-7 ring-1 ring-line">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-azure-50 text-azure">
                <Icon name={v.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{v.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-2xl bg-navy-900 p-7 text-white">
            <p className="text-lg leading-snug font-bold">
              Values you can hold us to, on every project.
            </p>
            <Link
              href="/start-project"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-aqua-400 hover:text-aqua-300"
            >
              Start your project →
            </Link>
          </li>
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow="What we do" title="Five capabilities, one team." />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="flex h-full flex-col rounded-2xl p-6 ring-1 ring-line transition-colors hover:ring-azure/40"
              >
                <Icon name={s.icon} className="size-6 text-azure" />
                <span className="mt-5 font-display font-semibold">{s.name}</span>
                <span className="mt-2 text-sm text-muted">{s.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Methodology tone="surface" />
      <WhyUs />

      <Section>
        <div className="grid items-center gap-10 rounded-3xl bg-surface p-10 ring-1 ring-line sm:p-14 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-medium text-azure">
              <MapPin aria-hidden="true" className="size-4" /> Where we are
            </p>
            <h2 className="mt-4 text-3xl font-bold">
              Based in {site.address.locality}, {site.address.region}. Working across South Africa.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted">
            We meet clients in person around Gauteng and work remotely with businesses across the
            country, from Johannesburg to the KwaZulu-Natal South Coast.
          </p>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
