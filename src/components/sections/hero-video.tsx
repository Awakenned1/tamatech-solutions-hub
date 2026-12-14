"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Container } from "@/components/ui/section";

/**
 * Background video for the homepage hero. Render it inside the hero's positioned <section>.
 * It plays muted on a loop and pauses once the hero is scrolled away. Visitors who prefer
 * reduced motion or have data saver on see the poster frame and can start it themselves.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // True when the visitor paused it (or asked for less motion or data), so scrolling back
  // to the hero doesn't start it again.
  const stayPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React sets `muted` as a property after hydration; browsers only autoplay muted video.
    video.muted = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
    stayPaused.current = reduceMotion || saveData;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (!stayPaused.current) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    stayPaused.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    // Turning the sound on is a request to hear it, so start the video if it's stopped.
    if (!video.muted && video.paused) {
      stayPaused.current = false;
      video.play().catch(() => {});
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 size-full object-cover"
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>

      {/* Shade behind the copy so the white logo and button stay readable over bright scenes:
          from the bottom on phones (copy sits low), from the left on large screens. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-black/10 lg:bg-linear-to-r lg:from-black/70 lg:via-black/30 lg:to-black/5"
      />

      {/* Controls clear the curved edge: bottom right on phones and tablets (the mascot is at
          the top there), bottom left on large screens (the mascot stands bottom right). */}
      <div className="pointer-events-none absolute inset-x-0 bottom-16 z-20 sm:bottom-20">
        <Container className="flex justify-end gap-2 lg:justify-start lg:px-16">
          <ControlButton label={playing ? "Pause video" : "Play video"} onClick={togglePlay}>
            {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
          </ControlButton>
          <ControlButton label={muted ? "Turn sound on" : "Turn sound off"} onClick={toggleSound}>
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </ControlButton>
        </Container>
      </div>
    </>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full bg-black/45 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-400"
    >
      <span aria-hidden="true" className="contents">
        {children}
      </span>
    </button>
  );
}
