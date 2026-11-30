"use client";

import SideNavLink from "@/components/shared/SideNavLink";
import { APP_NAME, HOME_PATH, NAV_ITEMS } from "@/config/website.config";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Pause before the navigation first appears, so it follows the page's own entrance. */
const ENTER_DELAY_MS = 700;
/** Scrolling faster than this (pixels per millisecond) sends the navigation away. */
const AWAY_SPEED = 0.35;
/** It returns once the page has been slower than that for this long. */
const RETURN_AFTER_MS = 160;

/**
 * The wheel. Rows sit on a cylinder seen from the side: each row is one step of rotation from
 * the next, so rows near the centre are evenly spaced and full size, and rows toward the rim
 * bunch up, shrink and fade, the way the far side of a wheel does.
 */
const ROW_ANGLE_DEG = 21;
/** Radius of the wheel in rem (100px): centre rows end up 36px apart. */
const WHEEL_RADIUS_REM = 6.25;
/** Mouse-wheel or finger travel (pixels) that turns the navigation by one row. */
const TURN_NOTCH = 40;
/** After turning it by hand, the wheel settles back on the current page. */
const SETTLE_AFTER_MS = 1600;

/**
 * Very light glass: almost clear, blurred and brightened so the page glows through it, with a
 * bright rim and a diagonal sheen standing in for refraction at the edges.
 */
const GLASS = cn(
  "bg-white/[0.14] backdrop-blur-[22px] backdrop-brightness-[1.12] backdrop-saturate-[1.9]",
  "ring-1 ring-white/45",
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_1px_0_0_rgba(255,255,255,0.35),inset_0_-10px_18px_-12px_rgba(255,255,255,0.55),0_18px_44px_-14px_rgba(11,19,34,0.22)]",
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0.06)_38%,rgba(255,255,255,0)_62%,rgba(255,255,255,0.28)_100%)]",
);

/**
 * Site navigation: a sliver of glass on the right side of the screen holding a vertical rail,
 * with the wordmark (the way back to Home) and the page links hanging off it like points on a
 * timeline. It turns like a scroll wheel: the current page sits at the centre, and rolling the
 * mouse wheel over it (or dragging it with a finger) turns the other rows through the centre. It slips away while
 * the page is scrolling fast and returns as the scroll settles. On phones it folds behind a
 * Menu button at the bottom right.
 */
export default function SideNav() {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(true);
  // The row turned to the centre by hand, until the wheel settles back on the current page.
  const [turned, setTurned] = useState<number | null>(null);
  const [menu, setMenu] = useState({ open: false, pathname });

  // The menu belongs to the page it was opened on: navigating away folds it.
  const open = menu.open && menu.pathname === pathname;
  const closeMenu = () => {
    setTurned(null);
    setMenu({ open: false, pathname });
  };

  // The wordmark is the Home link, so "Home" isn't listed twice.
  const items = [
    { href: HOME_PATH, label: APP_NAME, brand: true },
    ...NAV_ITEMS.filter((item) => item.href !== HOME_PATH).map((item) => ({
      ...item,
      brand: false,
    })),
  ];
  const count = items.length;
  const isCurrent = (href: string) =>
    href === HOME_PATH ? pathname === href : pathname.startsWith(href);
  const currentIndex = Math.max(
    items.findIndex((item) => isCurrent(item.href)),
    0,
  );
  // The row at the centre of the wheel.
  const focus = turned ?? currentIndex;

  // Away while the page scrolls fast; back as soon as it settles.
  useEffect(() => {
    let timer = window.setTimeout(() => setAway(false), ENTER_DELAY_MS);
    let lastY = window.scrollY;
    let lastTime = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const speed = Math.abs(window.scrollY - lastY) / Math.max(now - lastTime, 1);
      lastY = window.scrollY;
      lastTime = now;
      if (speed < AWAY_SPEED) return;

      setAway(true);
      setTurned(null);
      setMenu((current) => (current.open ? { ...current, open: false } : current));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setAway(false), RETURN_AFTER_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Rolling the mouse wheel over the navigation, or dragging it with a finger, turns it
  // (instead of scrolling the page). Left alone, it settles back on the current page.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    let travel = 0;
    let touchY = 0;
    let settle = 0;

    const turn = (distance: number) => {
      travel += distance;
      if (Math.abs(travel) < TURN_NOTCH) return;
      const step = Math.sign(travel);
      travel = 0;
      setTurned((value) => Math.min(Math.max((value ?? currentIndex) + step, 0), count - 1));
      window.clearTimeout(settle);
      settle = window.setTimeout(() => setTurned(null), SETTLE_AFTER_MS);
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      turn(event.deltaY);
    };
    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0].clientY;
      travel = 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      const y = event.touches[0].clientY;
      turn(touchY - y);
      touchY = y;
    };

    panel.addEventListener("wheel", onWheel, { passive: false });
    panel.addEventListener("touchstart", onTouchStart, { passive: true });
    panel.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.clearTimeout(settle);
      panel.removeEventListener("wheel", onWheel);
      panel.removeEventListener("touchstart", onTouchStart);
      panel.removeEventListener("touchmove", onTouchMove);
    };
  }, [currentIndex, count]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu((current) => ({ ...current, open: false }));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /** Where a row sits on the wheel, given how many steps it is from the centre. */
  const wheelStyle = (index: number) => {
    const angle = ((index - focus) * ROW_ANGLE_DEG * Math.PI) / 180;
    const facing = Math.max(Math.cos(angle), 0);
    const y = Math.sin(angle) * WHEEL_RADIUS_REM;
    return {
      transform: `translateY(calc(-50% + ${y.toFixed(3)}rem)) scale(${(0.5 + 0.5 * facing).toFixed(3)})`,
      opacity: Number((0.12 + 0.88 * facing ** 2.2).toFixed(3)),
    };
  };

  return (
    <nav
      aria-label="Main"
      data-away={away}
      data-open={open}
      className="group/nav fixed right-16 bottom-20 z-50 flex flex-col items-end gap-8 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2"
    >
      <div
        id="side-nav-panel"
        ref={panelRef}
        data-lenis-prevent
        className={cn(
          "relative h-248 w-178 origin-bottom-right touch-none r-28 lg:origin-right",
          GLASS,
          "transition-[translate,opacity,scale,filter] duration-700 ease-out-expo",
          // While the page moves fast, the navigation slides off the right edge.
          "group-data-[away=true]/nav:pointer-events-none group-data-[away=true]/nav:translate-x-[125%] group-data-[away=true]/nav:scale-[0.96] group-data-[away=true]/nav:opacity-0 group-data-[away=true]/nav:blur-[6px]",
          // On phones it stays folded until Menu is tapped.
          "max-lg:group-data-[open=false]/nav:pointer-events-none max-lg:group-data-[open=false]/nav:translate-y-12 max-lg:group-data-[open=false]/nav:scale-[0.92] max-lg:group-data-[open=false]/nav:opacity-0",
          // Keyboard users keep the navigation: focus inside it always brings it back.
          "focus-within:pointer-events-auto focus-within:translate-x-0 focus-within:translate-y-0 focus-within:scale-100 focus-within:opacity-100 focus-within:blur-none",
        )}
      >
        {/* The rail the items hang from. It fades out at both ends, like the rim of a wheel. */}
        <span
          aria-hidden
          className="absolute inset-y-14 right-24 w-px bg-[linear-gradient(to_bottom,rgba(11,19,34,0)_0%,rgba(11,19,34,0.32)_22%,rgba(11,19,34,0.32)_78%,rgba(11,19,34,0)_100%)]"
        />
        <ul className="absolute inset-y-0 right-22 left-0">
          {items.map((item, index) => (
            <li key={item.href} className="contents">
              <SideNavLink
                href={item.href}
                current={index === currentIndex}
                focused={index === focus}
                brand={item.brand}
                onClick={closeMenu}
                onFocus={() => setTurned(index)}
                style={wheelStyle(index)}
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
          "relative flex h-46 cursor-pointer items-center gap-9 rounded-full px-18 fs-14 leading-none font-medium text-ink lg:hidden",
          GLASS,
          "transition-[translate,opacity,scale] duration-700 ease-out-expo active:scale-[0.94] active:duration-150",
          "group-data-[away=true]/nav:pointer-events-none group-data-[away=true]/nav:translate-x-[150%] group-data-[away=true]/nav:opacity-0",
          "focus-visible:pointer-events-auto focus-visible:translate-x-0 focus-visible:opacity-100",
        )}
      >
        <span className="relative">{open ? "Close" : "Menu"}</span>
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
