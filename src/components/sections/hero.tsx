import Image from "next/image";
import { preload } from "react-dom";
import logoLight from "@/assets/logo-light.webp";
import { primaryCta, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { HeroVideo } from "@/components/sections/hero-video";
import { Mascot } from "@/components/sections/mascot";

const video = { src: "/video/landing.mp4", poster: "/video/landing-poster.webp" };

/** Homepage hero: the showreel video behind, the logo and main button, and a curved edge into the next section. */
export function Hero() {
  // The poster is the first thing painted in the hero, so fetch it with the page.
  preload(video.poster, { as: "image", fetchPriority: "high" });

  return (
    <section className="relative overflow-hidden bg-black text-white">
      <HeroVideo src={video.src} poster={video.poster} />

      <Container className="relative z-10 pt-12 pb-10 sm:pt-20 sm:pb-10 lg:px-16 lg:pt-24 lg:pb-6">
        {/* On large screens the mascot is no longer here, so the minimum height keeps the video's share of the screen. */}
        <div className="grid items-end gap-6 sm:gap-10 lg:min-h-[560px] lg:grid-cols-2 lg:gap-16">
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

          {/* The mascot sits above the copy on phones and tablets. On large screens he stands
              in the brand statement below instead (see BrandStatement). */}
          <div className="order-first flex items-end justify-center lg:hidden">
            <Mascot className="w-[32%] sm:w-[26%]" />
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
