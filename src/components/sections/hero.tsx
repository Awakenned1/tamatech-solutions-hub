import Image from "next/image";
import logoLight from "@/assets/logo-light.webp";
import { primaryCta, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { MascotTeam } from "@/components/sections/mascot";

/**
 * Homepage hero: navy gradient, the logo and main button, and a curved edge into the next
 * section. On large screens the bottom padding keeps the button clear of the curve.
 */
export function Hero() {
  return (
    <section className="bg-hero relative overflow-hidden text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure-400/15 blur-3xl" />
        <div className="absolute right-0 bottom-0 size-[500px] translate-x-1/3 translate-y-1/3 rounded-full bg-aqua-400/10 blur-3xl" />
      </div>

      <Container className="relative z-10 pt-12 pb-10 sm:pt-20 sm:pb-10 lg:px-16 lg:pt-24 lg:pb-28">
        <div className="grid items-end gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8 pb-8 sm:gap-10 sm:pb-12 lg:self-center lg:pb-0">
            {/* The logo is the page's main heading; its alt text gives the heading its name.
                The source file is 377px wide, so it can't go much larger without looking soft. */}
            <h1 className="animate-fade-up">
              <Image
                src={logoLight}
                alt={site.name}
                priority
                sizes="(min-width: 1024px) 345px, (min-width: 640px) 290px, 230px"
                className="h-16 w-auto sm:h-20 lg:h-24"
              />
            </h1>

            <div className="animate-fade-up [animation-delay:120ms]">
              <ButtonLink href={primaryCta.href} variant="accent" size="lg" arrow className="px-8">
                Start a project
              </ButtonLink>
            </div>
          </div>

          {/* The mascots sit above the copy on phones and tablets. On large screens they stand
              in the brand statement below instead (see BrandStatement). The main one keeps
              his earlier size: 56% of the group's width. */}
          <div className="order-first flex items-end justify-center lg:hidden">
            <MascotTeam className="w-[57%] sm:w-[46%]" />
          </div>
        </div>
      </Container>

      {/* Curved edge, filled with the next section's background. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 block h-16 w-full fill-surface sm:h-24 lg:h-[120px]"
      >
        <path d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" />
      </svg>
    </section>
  );
}
