import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Container } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp";
import { Logo } from "./logo";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/work" },
  { label: "Solutions", href: "/solutions" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

const getStarted = [
  { label: "Start Your Project", href: "/start-project" },
  { label: "Book an AI discovery call", href: "/consultation" },
  { label: "Integrated packages", href: "/solutions#packages" },
  { label: "Privacy notice (POPIA)", href: "/privacy" },
];

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-midnight text-white">
      <Container className="relative">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs font-display text-lg leading-snug text-white">
              {site.slogan}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/65">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white"
                >
                  <Mail aria-hidden="true" className="size-4 text-azure-300" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white"
                >
                  <Phone aria-hidden="true" className="size-4 text-azure-300" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white"
                >
                  <WhatsAppIcon className="size-4 text-azure-300" />
                  WhatsApp us
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin aria-hidden="true" className="size-4 text-azure-300" />
                {site.address.locality}, {site.address.region}
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <Column
              title="Services"
              links={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))}
            />
            <Column title="Company" links={company} />
            <Column title="Get started" links={getStarted} />
          </div>
        </div>
        <div className="flex flex-col gap-3 py-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            Built in South Africa ·{" "}
            <Link href="/privacy" className="hover:text-white">
              Privacy &amp; POPIA
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
