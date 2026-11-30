"use client";

import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** How far the content drifts while it crosses the viewport, as a percentage of its height. */
  amount?: number;
}

/** Moves its content slower than the page scrolls. Give the wrapper `overflow-hidden`. */
export default function Parallax({ children, className, amount = 8 }: ParallaxProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || prefersReducedMotion()) return;

    const distance = () => (outer.offsetHeight * amount) / 100;
    const tween = gsap.fromTo(
      inner,
      { y: () => -distance() },
      {
        y: () => distance(),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [amount]);

  return (
    <div ref={outerRef} className={cn("overflow-hidden", className)}>
      <div
        ref={innerRef}
        className="absolute inset-x-0 will-change-transform"
        style={{ top: `-${amount}%`, bottom: `-${amount}%` }}
      >
        {children}
      </div>
    </div>
  );
}
