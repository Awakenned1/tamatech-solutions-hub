import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CalendarCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us in Sandton, Johannesburg",
  description: `Contact TamaTech Business Solutions in ${site.address.locality}, ${site.address.region}. Email ${site.email} or call ${site.phone}.`,
  path: "/contact",
});

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: "Chat with us",
      href: site.whatsappHref,
      external: true,
    },
    { icon: MapPin, label: "Location", value: `${site.address.locality}, ${site.address.region}` },
    { icon: Clock, label: "Hours", value: site.hours },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact"
        title="Let's talk."
        lead="Questions, ideas or a project in mind? Send us a message and we'll reply within one business day."
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <aside className="space-y-8 lg:col-span-4">
            <ul className="space-y-6">
              {details.map(({ icon: IconC, label, value, href, external }) => (
                <li key={label} className="flex gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-azure-50 text-azure">
                    <IconC aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                        className="font-display text-lg font-medium hover:text-azure"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="font-display text-lg font-medium">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-midnight p-7 text-white">
              <CalendarCheck aria-hidden="true" className="size-6 text-azure-300" />
              <p className="mt-4 font-display text-lg font-semibold">Prefer to talk it through?</p>
              <p className="mt-2 text-sm text-white/65">
                Book a free AI discovery consultation, or tell us about a new project in detail.
              </p>
              <div className="mt-5 flex flex-col gap-2 text-sm font-medium">
                <Link href="/consultation" className="text-azure-300 hover:text-white">
                  Book a consultation →
                </Link>
                <Link href="/start-project" className="text-azure-300 hover:text-white">
                  Start your project →
                </Link>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              For privacy requests under POPIA (access, correction or deletion of your personal
              information), choose &ldquo;Privacy request&rdquo; as the topic or email{" "}
              <a href={`mailto:${site.email}`} className="underline">
                {site.email}
              </a>
              .
            </p>
          </aside>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-10 lg:col-span-8">
            <h2 className="text-2xl font-semibold">Send us a message</h2>
            <div className="mt-8">
              <Suspense>
                <EnquiryForm variant="contact" />
              </Suspense>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
