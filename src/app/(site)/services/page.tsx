import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { FinalCta, Methodology, Packages } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { Showreel } from "@/components/sections/showreel";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Software, Marketing, AI & Design Services",
  description:
    "Custom software, digital marketing, AI agents and automation, design and branding, and business registration and compliance, from one integrated team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        title="Everything your business needs to build, grow and lead."
        lead="Four specialist divisions and a compliance desk, working as one team with one process."
      >
        <ButtonLink href="/start-project" size="lg" variant="accent" arrow>
          Start Your Project
        </ButtonLink>
        <ButtonLink href="/consultation" size="lg" variant="outline-light">
          Book an AI discovery call
        </ButtonLink>
      </PageHero>

      <Showreel />

      <Section>
        <ul className="divide-y divide-line border-y border-line">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-6 py-10 transition-colors sm:grid-cols-12 sm:items-center"
              >
                <span className="font-display text-sm text-muted sm:col-span-1">0{i + 1}</span>
                <span className="flex items-center gap-4 sm:col-span-5">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-midnight text-azure-300">
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <span className="font-display text-2xl font-semibold group-hover:text-azure sm:text-3xl">
                    {s.name}
                  </span>
                </span>
                <span className="text-muted sm:col-span-5">{s.summary}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="hidden size-6 justify-self-end text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-azure sm:col-span-1 sm:block"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Methodology tone="surface" />
      <Packages />
      <FinalCta />
    </>
  );
}
