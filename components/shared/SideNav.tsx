"use client";

import SideNavLink from "@/components/shared/SideNavLink";
import { APP_NAME, HOME_PATH, NAV_ITEMS } from "@/config/website.config";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** How long the page must rest before the navigation comes back. */
const SCROLL_REST_MS = 320;
/** Pause before the navigation first appears, so it follows the page's own entrance. */
const ENTER_DELAY_MS = 700;
/** Gap between one row fading in and the next, when the panel returns. */
const STAGGER_MS = 45;
/** Height of one row plus the gap under it, in rem (40px + 2px). The markers move in these steps. */
const ROW_STEP_REM = 2.625;

/** Frosted glass: translucent, blurred, with a light rim on top and a soft shadow underneath. */
const GLASS =
  "bg-white/55 ring-1 ring-white/70 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_24px_60px_rgba(11,19,34,0.16)]";

/**
 * Site navigation: one glass panel on the right side of the screen, with the wordmark (the way
 * back to Home) on top of the page links. A dark marker sits behind the current page and
 * glides to the new one after a click; a soft highlight follows the pointer. The panel slips
 * away while the page is scrolling and returns when it comes to rest. On phones it folds
 * behind a Menu button at the bottom right.
 */
export default function SideNav() {
  const pathname = usePathname();
  const [away, setAway] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);
  const [menu, setMenu] = useState({ open: false, pathname });

  // The menu belongs to the page it was opened on: navigating away folds it.
  const open = menu.open && menu.pathname === pathname;
  const closeMenu = () => setMenu({ open: false, pathname });

  useEffect(() => {
    let timer = window.setTimeout(() => setAway(false), ENTER_DELAY_MS);

    const onScroll = () => {
      setAway(true);
      setHovered(null);
      setMenu((current) => (current.open ? { ...current, open: false } : current));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setAway(false), SCROLL_REST_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu((current) => ({ ...current, open: false }));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // The wordmark is the Home link, so "Home" isn't listed twice.
  const items = [
    { href: HOME_PATH, label: APP_NAME, brand: true },
    ...NAV_ITEMS.filter((item) => item.href !== HOME_PATH).map((item) => ({
      ...item,
      brand: false,
    })),
  ];
  const isCurrent = (href: string) =>
    href === HOME_PATH ? pathname === href : pathname.startsWith(href);
  const currentIndex = items.findIndex((item) => isCurrent(item.href));
  const rowOffset = (index: number) => ({ translate: `0 ${index * ROW_STEP_REM}rem` });

  return (
    <nav
      aria-label="Main"
      data-away={away}
      data-open={open}
      className="group/nav fixed right-16 bottom-20 z-50 flex flex-col items-end gap-8 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2"
    >
      <div
        id="side-nav-panel"
        onMouseLeave={() => setHovered(null)}
        onBlur={() => setHovered(null)}
        className={cn(
          "origin-bottom-right r-20 p-6 lg:origin-right",
          GLASS,
          "transition-[translate,opacity,scale,filter] duration-700 ease-out-expo",
          // While the page moves, the panel slides off the right edge.
          "group-data-[away=true]/nav:pointer-events-none group-data-[away=true]/nav:translate-x-[125%] group-data-[away=true]/nav:scale-[0.96] group-data-[away=true]/nav:opacity-0 group-data-[away=true]/nav:blur-[6px]",
          // On phones it stays folded until Menu is tapped.
          "max-lg:group-data-[open=false]/nav:pointer-events-none max-lg:group-data-[open=false]/nav:translate-y-12 max-lg:group-data-[open=false]/nav:scale-[0.92] max-lg:group-data-[open=false]/nav:opacity-0",
          // Keyboard users keep the navigation: focus inside it always brings it back.
          "focus-within:pointer-events-auto focus-within:translate-x-0 focus-within:translate-y-0 focus-within:scale-100 focus-within:opacity-100 focus-within:blur-none",
        )}
      >
        <ul className="relative flex w-164 flex-col gap-2">
          {/* Soft highlight that follows the pointer. */}
          <li
            aria-hidden
            style={rowOffset(hovered ?? Math.max(currentIndex, 0))}
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-40 r-12 bg-ink/7 transition-[translate,opacity] duration-500 ease-out-expo",
              hovered === null || hovered === currentIndex ? "opacity-0" : "opacity-100",
            )}
          />
          {/* Dark marker behind the current page. It glides to the new page after a click. */}
          <li
            aria-hidden
            style={rowOffset(Math.max(currentIndex, 0))}
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-40 r-12 bg-ink shadow-[0_10px_24px_rgba(11,19,34,0.3)] transition-[translate,opacity] duration-700 ease-out-expo",
              currentIndex < 0 && "opacity-0",
            )}
          />
          {items.map((item, index) => (
            <li
              key={item.href}
              style={{ transitionDelay: away ? "0ms" : `${120 + index * STAGGER_MS}ms` }}
              className="transition-[opacity,translate] duration-500 ease-out-expo group-data-[away=true]/nav:translate-x-8 group-data-[away=true]/nav:opacity-0"
            >
              <SideNavLink
                href={item.href}
                current={index === currentIndex}
                brand={item.brand}
                onClick={closeMenu}
                onHover={() => setHovered(index)}
              >
                {item.label}
              </SideNavLink>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="side-nav-panel"
        onClick={() => setMenu({ open: !open, pathname })}
        className={cn(
          "flex h-46 cursor-pointer items-center gap-9 rounded-full px-18 fs-14 leading-none font-medium text-ink lg:hidden",
          GLASS,
          "transition-[translate,opacity,scale] duration-700 ease-out-expo active:scale-[0.94] active:duration-150",
          "group-data-[away=true]/nav:pointer-events-none group-data-[away=true]/nav:translate-x-[150%] group-data-[away=true]/nav:opacity-0",
          "focus-visible:pointer-events-auto focus-visible:translate-x-0 focus-visible:opacity-100",
        )}
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden className="relative block size-10">
          <span
            className={cn(
              "absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current transition-transform duration-500 ease-out-expo",
              open && "rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rotate-90 bg-current transition-transform duration-500 ease-out-expo",
              open && "rotate-[135deg]",
            )}
          />
        </span>
      </button>
    </nav>
  );
}
