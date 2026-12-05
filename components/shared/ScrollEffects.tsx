"use client";

import { LEGAL_PATH } from "@/config/website.config";
import { prefersReducedMotion } from "@/lib/motion";
import { setSmoothScroll } from "@/lib/smooth-scroll";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide scroll behaviour, mounted once in SiteLayout:
 * - Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
 * - reveals: adds "is-inview" to every [data-reveal] element as it enters the viewport
 *   (the animation itself is CSS, see app/globals.css)
 */
export default function ScrollEffects() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ duration: 1.15, anchors: true });
    lenisRef.current = lenis;
    setSmoothScroll(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      setSmoothScroll(null);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    let frame = 0;
    const scan = () => {
      frame = 0;
      document
        .querySelectorAll("[data-reveal]:not(.is-inview)")
        .forEach((element) => observer.observe(element));
    };
    const scheduleScan = () => {
      if (!frame) frame = requestAnimationFrame(scan);
    };

    scan();
    // Pages and filtered lists add elements after the first scan.
    const mutations = new MutationObserver(scheduleScan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  // A new page starts at the top, with scroll-driven animations measured against its layout.
  // Switching between tabs of one page (the legal documents) keeps the visitor where they are.
  const previousPathRef = useRef(pathname);
  useEffect(() => {
    const previous = previousPathRef.current;
    previousPathRef.current = pathname;
    if (!isTabSwitch(previous, pathname)) lenisRef.current?.scrollTo(0, { immediate: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}

/** Pages whose tabs are separate addresses under one path, e.g. /legal/privacy and /legal/terms. */
const TABBED_PATHS = [LEGAL_PATH];

function isTabSwitch(from: string, to: string): boolean {
  return (
    from !== to &&
    TABBED_PATHS.some((path) => from.startsWith(`${path}/`) && to.startsWith(`${path}/`))
  );
}
