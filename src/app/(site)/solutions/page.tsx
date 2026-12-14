import type { Metadata } from "next";
import Link from "next/link";
import { services, type IconName } from "@/content/services";
import { FinalCta, Industries, Packages } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeading } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Solutions by Business Goal",
  description:
    "Solutions built around business goals: launching, winning customers, automating admin, selling online and winning tenders.",
  path: "/solutions",
});

const goals: { icon: IconName; goal: string; text: string; services: string[] }[] = [
  {
    icon: "rocket",
    goal: "Launch a new business",
    text: "Register your company, create a brand and go live with a professional website and business email, ready to trade.",
    services: [
      "business-registration-compliance",
      "design-branding",
      "custom-software-development",
    ],
  },
  {
    icon: "target",
    goal: "Win more customers",
    text: "Turn your website into a lead engine with search, paid campaigns, social content and proper tracking.",
    services: ["digital-marketing", "design-branding"],
  },
  {
    icon: "workflow",
    goal: "Automate admin",
    text: "Hand repetitive work to AI agents and automations that connect your tools, with people approving what matters.",
    services: ["ai-agents-automation", "custom-software-development"],
  },
  {
    icon: "store",
    goal: "Serve and sell online",
    text: "Customer portals, booking systems and e-commerce stores that make it easy to buy from and work with you.",
    services: ["custom-software-development", "digital-marketing"],
  },
  {
    icon: "sparkles",
    goal: "Look as good as your work",
    text: "A refreshed identity, website and collateral that make you look established and trustworthy.",
    services: ["design-branding", "custom-software-development"],
  },
  {
    icon: "handshake",
    goal: "Get tender ready",
    text: "Compliance documents, CSD registration and a professional company profile for procurement teams.",
    services: ["business-registration-compliance", "design-branding"],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Solutions", path: "/solutions" }]}
        eyebrow="Solutions"
        title="Start with the goal. We'll bring the right team."
        lead="Most business challenges need more than one discipline. Our solutions combine software, marketing, AI, design and compliance around the outcome you're after."
      >
        <ButtonLink href="/start-project" size="lg" variant="accent" arrow>
          Start Your Project
        </ButtonLink>
        <ButtonLink href="#packages" size="lg" variant="outline-light">
          See packages
        </ButtonLink>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="By business goal" title="What are you trying to achieve?" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((g) => (
            <div key={g.goal} className="reveal flex flex-col rounded-2xl p-8 ring-1 ring-line">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-azure-50 text-azure">
                <Icon name={g.icon} className="size-5" />
              </span>
              <h2 className="mt-6 text-xl font-semibold">{g.goal}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{g.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                {g.services.map((slug) => {
                  const s = services.find((x) => x.slug === slug)!;
                  return (
                    <li key={slug}>
                      <Link
                        href={`/services/${slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-medium text-ink/75 ring-1 ring-line hover:text-azure hover:ring-azure/40"
                      >
                        <Icon name={s.icon} className="size-3.5" />
                        {s.shortName}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Packages id="packages" tone="surface" />
      <Industries />
      <FinalCta />
    </>
  );
}
