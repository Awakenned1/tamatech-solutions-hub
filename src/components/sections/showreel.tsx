import { Container } from "@/components/ui/section";
import { ShowreelVideo } from "@/components/sections/showreel-video";

const video = { src: "/video/landing.mp4", poster: "/video/landing-poster.webp" };

/** Showreel: the video in a rounded frame, between the services page's hero and its list. */
export function Showreel() {
  return (
    <section aria-label="Showreel" className="bg-white pt-16 sm:pt-20 lg:pt-24">
      <Container>
        <div className="relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-2xl bg-midnight shadow-[0_30px_60px_-20px_rgb(4_18_43/0.45)] ring-1 ring-black/5 sm:rounded-3xl">
          <ShowreelVideo src={video.src} poster={video.poster} />
        </div>
      </Container>
    </section>
  );
}
