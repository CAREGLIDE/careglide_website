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
/** Gap between one pill starting to move and the next. */
const STAGGER_MS = 45;

/** Slides a pill off the right edge while the page is moving. */
const AWAY =
  "group-data-[away=true]/nav:pointer-events-none group-data-[away=true]/nav:translate-x-[150%] group-data-[away=true]/nav:opacity-0";
/** Keyboard users keep the navigation: focus inside it always brings the pills back. */
const KEEP_ON_FOCUS =
  "group-focus-within/nav:pointer-events-auto group-focus-within/nav:translate-x-0 group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100";
/** On phones the pills stay folded until Menu is tapped. */
const FOLDED =
  "max-lg:group-data-[open=false]/nav:pointer-events-none max-lg:group-data-[open=false]/nav:translate-y-12 max-lg:group-data-[open=false]/nav:opacity-0";

/**
 * Site navigation: a column of pills down the right side of the screen, with the wordmark
 * (the way back to Home) on top. The pills slip away while the page is scrolling and return
 * when it comes to rest. On phones they fold into a Menu pill at the bottom right.
 */
export default function SideNav() {
  const pathname = usePathname();
  const [away, setAway] = useState(true);
  const [menu, setMenu] = useState({ open: false, pathname });

  // The menu belongs to the page it was opened on: navigating away folds it.
  const open = menu.open && menu.pathname === pathname;
  const closeMenu = () => setMenu({ open: false, pathname });

  useEffect(() => {
    let timer = window.setTimeout(() => setAway(false), ENTER_DELAY_MS);

    const onScroll = () => {
      setAway(true);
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

  const isCurrent = (href: string) =>
    href === HOME_PATH ? pathname === href : pathname.startsWith(href);
  // The wordmark is the Home link, so "Home" isn't listed twice.
  const links = NAV_ITEMS.filter((item) => item.href !== HOME_PATH);
  // Pills leave together and come back one after another.
  const delay = (index: number) => ({ transitionDelay: away ? "0ms" : `${index * STAGGER_MS}ms` });

  return (
    <nav
      aria-label="Main"
      data-away={away}
      data-open={open}
      className="group/nav fixed right-16 bottom-20 z-50 flex flex-col items-end gap-6 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2"
    >
      <ul id="side-nav-links" className="flex flex-col items-end gap-6">
        <li>
          <SideNavLink
            href={HOME_PATH}
            current={isCurrent(HOME_PATH)}
            brand
            onClick={closeMenu}
            style={delay(0)}
            className={cn(AWAY, FOLDED, KEEP_ON_FOCUS)}
          >
            {APP_NAME}
          </SideNavLink>
        </li>
        {links.map((item, index) => (
          <li key={item.href}>
            <SideNavLink
              href={item.href}
              current={isCurrent(item.href)}
              onClick={closeMenu}
              style={delay(index + 1)}
              className={cn(AWAY, FOLDED, KEEP_ON_FOCUS)}
            >
              {item.label}
            </SideNavLink>
          </li>
        ))}
      </ul>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="side-nav-links"
        onClick={() => setMenu({ open: !open, pathname })}
        style={delay(0)}
        className={cn(
          "flex h-44 cursor-pointer items-center gap-9 rounded-full bg-ink px-18 fs-14 leading-none font-medium text-sky shadow-[0_10px_30px_rgba(11,19,34,0.28)] lg:hidden",
          "transition-[translate,opacity,scale] duration-500 ease-out-expo active:scale-[0.94] active:duration-150",
          AWAY,
          KEEP_ON_FOCUS,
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
