"use client";

import { prefersReducedMotion } from "@/lib/motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

/** How far the visitor scrolls while the hero is held, as a share of the viewport height. */
const PIN_DISTANCE = 1.6;
/** How much of one letter's colour sweep has run before the next letter starts. */
const LETTER_OVERLAP = 0.42;
/** The two words shrink a little as they part, so the gap between them reads as an opening. */
const WORD_SCALE = 0.84;
/** Space kept between a word and the edge it travels to, as a share of the font size. */
const EDGE_MARGIN = 0.075;

interface HeroPinProps {
  children: ReactNode;
  className?: string;
}

/**
 * Holds the home hero in place while the visitor scrolls, and lets that scroll drive three
 * things at once:
 * - the video plays forward (and back) with the scroll
 * - the wordmark glides from white to the brand colour, letter by letter (`.glide-letter`)
 * - its two words part and travel to the edges (`[data-glide-word="start" | "end"]`)
 * When the last letter has turned, the hero lets go and the page scrolls on.
 */
export default function HeroPin({ children, className }: HeroPinProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion()) return;

    const video = section.querySelector("video");
    // The frame the scroll is asking for. Applied when the video has finished its last seek.
    let wantedTime = 0;
    const seek = () => {
      if (!video || !video.duration || video.seeking) return;
      if (Math.abs(video.currentTime - wantedTime) > 0.02) video.currentTime = wantedTime;
    };
    video?.addEventListener("seeked", seek);

    const context = gsap.context(() => {
      const frame = section.querySelector<HTMLElement>("[data-glide-frame]");
      const startWord = section.querySelector<HTMLElement>('[data-glide-word="start"]');
      const endWord = section.querySelector<HTMLElement>('[data-glide-word="end"]');
      const letters = gsap.utils.toArray<HTMLElement>(".glide-letter");
      if (!frame || !startWord || !endWord || letters.length === 0) return;

      const length = (letters.length - 1) * LETTER_OVERLAP + 1;
      const margin = () => parseFloat(getComputedStyle(frame).fontSize) * EDGE_MARGIN;
      const clock = { progress: 0 };

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * PIN_DISTANCE}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        // Each letter's sweep overlaps the next, so the colour travels across the word.
        .to(letters, {
          backgroundPosition: "0% 0%",
          ease: "none",
          duration: 1,
          stagger: LETTER_OVERLAP,
        })
        .to(
          startWord,
          {
            x: () => margin() - startWord.offsetLeft,
            scale: WORD_SCALE,
            transformOrigin: "left top",
            ease: "power2.inOut",
            duration: length,
          },
          0,
        )
        .to(
          endWord,
          {
            x: () => frame.clientWidth - margin() - (endWord.offsetLeft + endWord.offsetWidth),
            scale: WORD_SCALE,
            transformOrigin: "right top",
            ease: "power2.inOut",
            duration: length,
          },
          0,
        )
        .to(
          clock,
          {
            progress: 1,
            ease: "none",
            duration: length,
            onUpdate: () => {
              if (!video || !video.duration) return;
              wantedTime = clock.progress * (video.duration - 0.05);
              seek();
            },
          },
          0,
        );
    }, section);

    return () => {
      video?.removeEventListener("seeked", seek);
      context.revert();
    };
  }, []);

  return (
    // data-hide-header: the site header stays away while the hero (and its wordmark) is on screen.
    <section ref={ref} data-hide-header className={className}>
      {children}
    </section>
  );
}
