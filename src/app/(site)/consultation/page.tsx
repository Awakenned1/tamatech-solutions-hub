import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import bot from "@/assets/tamatech-bot-560.webp";
import { BookingForm } from "@/components/forms/booking-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "AI Discovery Consultation",
  description:
    "Book a free AI discovery consultation with TamaTech. Find out where AI and automation will save your business time and money.",
  path: "/consultation",
});

const agenda = [
  "Walk through how work flows through your business today",
  "Identify repetitive tasks that AI or automation can take on",
  "Discuss data, privacy (POPIA) and where people should stay in control",
  "Agree practical next steps, from quick wins to a phased plan",
];

export default function ConsultationPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "AI Discovery Consultation", path: "/consultation" }]}
        eyebrow="AI discovery consultation"
        title="Find out where AI will pay off in your business."
        lead="A free, no-obligation working session with our AI team, by video, phone or in person in Gauteng."
        aside={
          <Image
            src={bot}
            alt=""
            sizes="320px"
            className="mx-auto hidden w-64 drop-shadow-[0_30px_60px_rgb(55_162_214/0.25)] lg:block"
            priority
          />
        }
      />
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-xl font-semibold">What we&apos;ll cover</h2>
              <ul className="mt-6 space-y-4">
                {agenda.map((a) => (
                  <li key={a} className="flex gap-3 text-ink/80">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-azure" />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-8 rounded-xl bg-white p-5 text-sm text-muted ring-1 ring-line">
                Choose a preferred time and we&apos;ll confirm by email. All times are South African
                Standard Time (SAST).
              </p>
            </div>
          </aside>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10 lg:col-span-8">
            <h2 className="text-2xl font-semibold">Request your consultation</h2>
            <div className="mt-8">
              <BookingForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
