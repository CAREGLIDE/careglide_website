"use client";

import { prefersReducedMotion } from "@/lib/motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface RevealTextProps {
  as?: "h1" | "h2" | "h3" | "p" | "div";
  children: ReactNode;
  className?: string;
  /** Milliseconds to wait after the text scrolls into view. */
  delay?: number;
}

/** Text that rises into place line by line when it scrolls into view. */
export default function RevealText({
  as: Tag = "p",
  children,
  className,
  delay = 0,
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (prefersReducedMotion()) {
      element.style.visibility = "visible";
      return;
    }

    let split: SplitText | undefined;
    let cancelled = false;

    // Lines can only be measured once the web font has loaded.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      split = SplitText.create(element, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) => {
          gsap.set(element, { visibility: "visible" });
          return gsap.from(self.lines, {
            yPercent: 118,
            duration: 1.15,
            ease: "expo.out",
            stagger: 0.085,
            delay: delay / 1000,
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          });
        },
      });
    });

    return () => {
      cancelled = true;
      split?.revert();
    };
  }, [delay]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      data-reveal-text
      className={className}
    >
      {children}
    </Tag>
  );
}
