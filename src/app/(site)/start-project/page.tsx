import type { Metadata } from "next";
import { Suspense } from "react";
import { methodology } from "@/content/company";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Start Your Project",
  description:
    "Tell us about your project. We'll reply within one business day with ideas, next steps and, if you'd like, a written quotation approved by our team.",
  path: "/start-project",
});

export default function StartProjectPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Start Your Project", path: "/start-project" }]}
        eyebrow="Start your project"
        title="Tell us what you want to build."
        lead="A few details help us understand your goals. We'll come back within one business day with questions, ideas and next steps."
      />
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10 lg:col-span-8">
            <Suspense>
              <EnquiryForm variant="start_project" />
            </Suspense>
          </div>
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-xl font-semibold">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {[
                  {
                    t: "We review your brief",
                    d: "A member of our team reviews every submission.",
                  },
                  {
                    t: "Discovery call",
                    d: "A short call to understand your goals, users and constraints.",
                  },
                  {
                    t: "Written proposal",
                    d: "Scope, timeline and price, prepared and approved by our team. Nothing is binding until you accept.",
                  },
                  {
                    t: "We get to work",
                    d: `Following our ${methodology.length}-stage process, with regular demos.`,
                  },
                ].map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-midnight font-display text-xs text-white">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-medium">{s.t}</span>
                      <span className="mt-1 block text-sm text-muted">{s.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
