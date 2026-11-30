"use client";

import { prefersReducedMotion } from "@/lib/motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Light blue (the `sky-deep` token): the colour words wait in before the scroll reaches them. */
const FAINT_COLOR = "#b9cdf5";

interface ScrubTextProps {
  as?: "h2" | "h3" | "p" | "div";
  children: ReactNode;
  className?: string;
  /** Colour of the words the scroll hasn't reached yet. */
  from?: string;
}

/**
 * Text that fills in with its real colour, word by word, as the visitor scrolls through it,
 * and fades back if they scroll up.
 */
export default function ScrubText({
  as: Tag = "p",
  children,
  className,
  from = FAINT_COLOR,
}: ScrubTextProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const color = getComputedStyle(element).color;
    let split: SplitText | undefined;
    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;
      split = SplitText.create(element, {
        type: "words",
        autoSplit: true,
        onSplit: (self) =>
          gsap.fromTo(
            self.words,
            { color: from },
            {
              color,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: { trigger: element, start: "top 82%", end: "bottom 52%", scrub: 0.4 },
            },
          ),
      });
    });

    return () => {
      cancelled = true;
      split?.revert();
    };
  }, [from]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}
