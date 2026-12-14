import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-hero relative overflow-hidden text-white">
        <Container className="relative py-32 sm:py-44">
          <p className="font-display text-sm font-semibold text-aqua-400">404</p>
          <h1 className="mt-4 max-w-2xl text-5xl font-bold sm:text-6xl">
            This page has moved or doesn&apos;t exist.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">
            Our website has been rebuilt. You&apos;ll find everything from our services to our work
            using the links below.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/" size="lg" variant="accent" arrow>
              Back to home
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="outline-light">
              Our services
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="outline-light">
              Contact us
            </ButtonLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
