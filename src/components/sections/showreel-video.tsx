"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

/**
 * The showreel video and its controls. Render it inside a positioned frame: the video fills it.
 * It plays muted on a loop while on screen and pauses once scrolled away. Visitors who prefer
 * reduced motion or have data saver on see the poster frame and can start it themselves.
 */
export function ShowreelVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // True when the visitor paused it (or asked for less motion or data), so scrolling back
  // to it doesn't start it again.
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

      {/* A light shade along the bottom so the controls stay visible over bright scenes. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/45 to-transparent"
      />

      <div className="absolute right-3 bottom-3 flex gap-2 sm:right-5 sm:bottom-5">
        <ControlButton label={playing ? "Pause video" : "Play video"} onClick={togglePlay}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
        </ControlButton>
        <ControlButton label={muted ? "Turn sound on" : "Turn sound off"} onClick={toggleSound}>
          {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        </ControlButton>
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
      className="inline-flex size-10 items-center justify-center rounded-full bg-black/45 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-400"
    >
      <span aria-hidden="true" className="contents">
        {children}
      </span>
    </button>
  );
}
