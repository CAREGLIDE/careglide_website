"use client";

import SideNavLink from "@/components/shared/SideNavLink";
import { APP_NAME, HOME_PATH, NAV_ITEMS } from "@/config/website.config";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Pause before the navigation first appears, so it follows the page's own entrance. */
const ENTER_DELAY_MS = 700;
/** How often the scroll position is sampled to tell which way the page is moving. */
const SAMPLE_MS = 90;
/** Movement smaller than this (pixels per sample) counts as standing still. */
const STILL_PX = 3;

/**
 * The wheel. Rows sit on a cylinder seen from the side: each row is one step of rotation from
 * the next, so rows near the centre are evenly spaced and full size, and rows toward the rim
 * bunch up, shrink and fade, the way the far side of a wheel does.
 */
const ROW_ANGLE_DEG = 20;
/** Radius of the wheel in rem (124px): centre rows end up about 42px apart. */
const WHEEL_RADIUS_REM = 7.75;
/** Mouse-wheel or finger travel (pixels) that turns the navigation by one row. */
const TURN_NOTCH = 40;
/** After turning it by hand, the wheel settles back on the current page. */
const SETTLE_AFTER_MS = 1600;

/**
 * Barely-there glass: almost clear, with a light blur and a lift in brightness so the page
 * stays visible through it, a bright rim and a diagonal sheen standing in for refraction.
 */
const GLASS = cn(
  "bg-white/[0.04] backdrop-blur-[6px] backdrop-brightness-[1.18] backdrop-saturate-[1.6]",
  "ring-1 ring-white/35",
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.75),inset_1px_0_0_rgba(255,255,255,0.25),inset_0_-10px_18px_-12px_rgba(255,255,255,0.4),0_14px_36px_-16px_rgba(11,19,34,0.18)]",
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.34)_0%,rgba(255,255,255,0.03)_36%,rgba(255,255,255,0)_64%,rgba(255,255,255,0.16)_100%)]",
);

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Site navigation: a sliver of glass on the right side of the screen holding a vertical rail,
 * with the wordmark (the way back to Home) and the page links hanging off it like points on a
 * timeline. It turns like a scroll wheel: rolling the mouse wheel over it (or dragging it with
 * a finger) turns the rows through the centre. It slips away while the page scrolls down and
 * returns when the page scrolls up or stops. On phones it folds behind a Menu button at the
 * bottom right.
 */
export default function SideNav() {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(true);
  // The row turned to the centre by hand, until the wheel settles back.
  const [turned, setTurned] = useState<number | null>(null);
  // The link just clicked: it is shown as current straight away, while the page loads.
  const [pending, setPending] = useState<{ href: string; from: string } | null>(null);
  const [menu, setMenu] = useState({ open: false, pathname });

  // The menu belongs to the page it was opened on: navigating away folds it.
  const open = menu.open && menu.pathname === pathname;

  // The wordmark is the Home link, so "Home" isn't listed twice.
  const items = [
    { href: HOME_PATH, label: APP_NAME, brand: true },
    ...NAV_ITEMS.filter((item) => item.href !== HOME_PATH).map((item) => ({
      ...item,
      brand: false,
    })),
  ];
  const count = items.length;
  // -1 on a page outside the menu (Terms and privacy): no row is marked current.
  const indexOf = (path: string) =>
    items.findIndex((item) =>
      item.href === HOME_PATH ? path === item.href : path.startsWith(item.href),
    );
  // A click counts until the page has actually changed.
  const activeIndex =
    pending && pending.from === pathname ? indexOf(pending.href) : indexOf(pathname);

  // The wheel never turns its first or last row to the centre: that would leave half of the
  // panel empty. The end rows stop one step short of it instead.
  const firstStop = Math.min(1, count - 1);
  const lastStop = Math.max(count - 2, firstStop);
  const centre = clamp(turned ?? activeIndex, firstStop, lastStop);

  // Away while the page scrolls down; back when it scrolls up or stands still. The position is
  // sampled on a timer, so this doesn't depend on when scroll events happen to stop.
  useEffect(() => {
    let lastY = window.scrollY;
    let entered = false;
    const enter = window.setTimeout(() => {
      entered = true;
      setAway(false);
    }, ENTER_DELAY_MS);

    const sample = window.setInterval(() => {
      const y = window.scrollY;
      const moved = y - lastY;
      lastY = y;
      if (!entered) return;

      if (moved > STILL_PX) {
        setAway(true);
        setTurned(null);
        setMenu((current) => (current.open ? { ...current, open: false } : current));
      } else {
        setAway(false);
      }
    }, SAMPLE_MS);

    return () => {
      window.clearTimeout(enter);
      window.clearInterval(sample);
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
      setTurned((value) =>
        clamp(clamp(value ?? activeIndex, firstStop, lastStop) + step, firstStop, lastStop),
      );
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
  }, [activeIndex, firstStop, lastStop]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu((current) => ({ ...current, open: false }));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /** Height of a row on the wheel (rem from the wheel's own centre), by steps from the centre. */
  const heightAt = (index: number) =>
    Math.sin(((index - centre) * ROW_ANGLE_DEG * Math.PI) / 180) * WHEEL_RADIUS_REM;
  // The rows are kept centred in the panel as a group, so the space above the first row and
  // below the last is always the same.
  const lift = (heightAt(0) + heightAt(count - 1)) / 2;

  /** Where a row sits on the wheel. */
  const wheelStyle = (index: number) => {
    const facing = Math.max(Math.cos(((index - centre) * ROW_ANGLE_DEG * Math.PI) / 180), 0);
    return {
      transform: `translateY(calc(-50% + ${(heightAt(index) - lift).toFixed(3)}rem)) scale(${(0.56 + 0.44 * facing).toFixed(3)})`,
      opacity: Number((0.36 + 0.64 * facing ** 2).toFixed(3)),
    };
  };

  const select = (href: string) => {
    // Show the click at once: the row becomes current and the wheel starts turning to it
    // while the next page loads.
    setPending({ href, from: pathname });
    setTurned(null);
    setMenu({ open: false, pathname });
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
          "relative h-232 w-200 origin-bottom-right touch-none r-30 lg:origin-right",
          GLASS,
          "transition-[translate,opacity,scale,filter] duration-700 ease-out-expo",
          // While the page scrolls down, the navigation slides off the right edge.
          "group-data-[away=true]/nav:pointer-events-none group-data-[away=true]/nav:translate-x-[125%] group-data-[away=true]/nav:scale-[0.96] group-data-[away=true]/nav:opacity-0 group-data-[away=true]/nav:blur-[6px]",
          // On phones it stays folded until Menu is tapped.
          "max-lg:group-data-[open=false]/nav:pointer-events-none max-lg:group-data-[open=false]/nav:translate-y-12 max-lg:group-data-[open=false]/nav:scale-[0.92] max-lg:group-data-[open=false]/nav:opacity-0",
          // Keyboard users keep the navigation: focus inside it always brings it back.
          "has-[:focus-visible]:pointer-events-auto has-[:focus-visible]:translate-x-0 has-[:focus-visible]:translate-y-0 has-[:focus-visible]:scale-100 has-[:focus-visible]:opacity-100 has-[:focus-visible]:blur-none",
        )}
      >
        {/* The rail the items hang from. It fades out at both ends, like the rim of a wheel. */}
        <span
          aria-hidden
          className="absolute inset-y-14 right-24 w-px bg-[linear-gradient(to_bottom,rgba(11,19,34,0)_0%,rgba(11,19,34,0.3)_20%,rgba(11,19,34,0.3)_80%,rgba(11,19,34,0)_100%)]"
        />
        <ul className="absolute inset-y-0 right-22 left-0">
          {items.map((item, index) => (
            <li key={item.href} className="contents">
              <SideNavLink
                href={item.href}
                current={index === activeIndex}
                centred={index === centre}
                brand={item.brand}
                onClick={() => select(item.href)}
                onKeyboardFocus={() => setTurned(index)}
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
          "relative flex h-46 cursor-pointer items-center gap-9 rounded-full px-18 fs-14 leading-none font-medium text-ink [text-shadow:0_0_10px_rgba(255,255,255,0.9)] lg:hidden",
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
