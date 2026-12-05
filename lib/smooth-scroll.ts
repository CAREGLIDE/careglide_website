import { prefersReducedMotion } from "@/lib/motion";
import type Lenis from "lenis";

/** The page's Lenis instance, registered by ScrollEffects while it runs. */
let current: Lenis | null = null;

export function setSmoothScroll(lenis: Lenis | null) {
  current = lenis;
}

/** Scrolls an element to the top of the viewport (minus its scroll-margin), smoothly when allowed. */
export function scrollToElement(element: HTMLElement) {
  if (current) {
    current.scrollTo(element);
    return;
  }
  element.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}
