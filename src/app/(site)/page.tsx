import type { Metadata } from "next";
import { site } from "@/content/site";
import { Hero } from "@/components/sections/hero";
import {
  AiBanner,
  BrandStatement,
  FeaturedWork,
  FinalCta,
  Methodology,
  ServicesOverview,
  Testimonials,
} from "@/components/sections/home";
import { getFeaturedProjects } from "@/lib/data/projects";
import { getTestimonials } from "@/lib/data/testimonials";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Software, AI, Marketing & Design in Johannesburg | TamaTech",
  absoluteTitle: true,
  description:
    "Custom software, AI agents and automation, digital marketing, brand design and company registration for South African businesses. Based in Sandton, Johannesburg.",
  path: "/",
  shareTitle: site.name,
});

/** Landing page: short sections, each leading to a page with the detail. */
export default async function HomePage() {
  const [featured, testimonials] = await Promise.all([getFeaturedProjects(3), getTestimonials()]);
  return (
    <>
      <Hero />
      <BrandStatement />
      <ServicesOverview />
      <FeaturedWork projects={featured} />
      <Methodology compact />
      <AiBanner />
      <Testimonials items={testimonials} />
      <FinalCta minimal />
    </>
  );
}
