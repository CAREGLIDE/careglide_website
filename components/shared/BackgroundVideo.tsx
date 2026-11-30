"use client";

import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { VideoType } from "@/types";
import { useEffect, useRef } from "react";

/** Phones get the smaller portrait encode. Matches Tailwind's `md` breakpoint. */
const MOBILE_QUERY = "(max-width: 767px)";

interface BackgroundVideoProps {
  video: VideoType;
  /**
   * "loop" plays on its own while on screen. "scroll" never plays: something else moves it
   * frame by frame (the home hero sets `currentTime` from the scroll position, see HeroPin).
   */
  playback?: "loop" | "scroll";
  className?: string;
}

/**
 * A silent video that fills its frame. The poster shows first, and is all that visitors who
 * ask for reduced motion see.
 */
export default function BackgroundVideo({
  video,
  playback = "loop",
  className,
}: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    // Browsers only start muted video, and React doesn't reliably render the attribute.
    element.muted = true;

    if (playback === "scroll") {
      // iOS won't show frames of a video that has never played: start it once, then hold it.
      element
        .play()
        .then(() => element.pause())
        .catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, [playback]);

  return (
    <div className={cn("overflow-hidden", className)}>
      {/* The poster is a plain <picture> so it paints before any JavaScript runs. */}
      <picture>
        <source media={MOBILE_QUERY} srcSet={video.mobile.poster} />
        <img
          src={video.desktop.poster}
          alt={video.label}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />
      </picture>
      <video
        ref={ref}
        muted
        playsInline
        loop={playback === "loop"}
        preload={playback === "scroll" ? "auto" : "metadata"}
        aria-hidden
        tabIndex={-1}
        className="absolute inset-0 size-full object-cover"
      >
        <source media={MOBILE_QUERY} src={video.mobile.mp4} type="video/mp4" />
        <source src={video.desktop.mp4} type="video/mp4" />
      </video>
    </div>
  );
}
