import type { Post } from "@/content/posts";
import type { Project } from "@/content/projects";
import type { Service } from "@/content/services";
import { site } from "@/content/site";

const orgId = `${site.url}/#organization`;
const telephone = site.phone.replace(/\s/g, "");

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId,
    name: site.name,
    alternateName: site.shortName,
    slogan: site.slogan,
    description: site.description,
    url: site.url,
    // Google needs a logo at least 112px on each side; the wordmark is only 105px tall.
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/brand/emblem-192.png`,
      width: 192,
      height: 192,
    },
    image: `${site.url}/opengraph-image`,
    email: site.email,
    telephone,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone,
      email: site.email,
      areaServed: site.address.countryCode,
      availableLanguage: ["English"],
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.openingHours.days,
      opens: site.openingHours.opens,
      closes: site.openingHours.closes,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    areaServed: { "@type": "Country", name: "South Africa" },
    knowsAbout: [
      "Custom software development",
      "Digital marketing",
      "AI agents and automation",
      "Brand design",
      "Company registration and compliance",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    alternateName: site.shortName,
    publisher: { "@id": orgId },
    inLanguage: "en-ZA",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    serviceType: service.name,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "South Africa" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.name,
      itemListElement: service.offerings.map((o) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: o.title, description: o.text },
      })),
    },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.cover
      ? post.cover.startsWith("http")
        ? post.cover
        : `${site.url}${post.cover}`
      : `${site.url}/opengraph-image`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { "@type": "Organization", name: post.author === "TamaTech" ? site.name : post.author },
    publisher: { "@id": orgId },
    url: `${site.url}/insights/${post.slug}`,
    mainEntityOfPage: `${site.url}/insights/${post.slug}`,
    keywords: post.tags.join(", "),
    inLanguage: "en-ZA",
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.client}: ${project.title}`,
    description: project.summary,
    url: `${site.url}/work/${project.slug}`,
    image: project.cover.startsWith("http") ? project.cover : `${site.url}${project.cover}`,
    creator: { "@id": orgId },
    about: project.industry,
  };
}
