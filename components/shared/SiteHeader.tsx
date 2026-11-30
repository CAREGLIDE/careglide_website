"use client";

import PillButton from "@/components/shared/PillButton";
import { APP_NAME, CONTACT_PATH, HOME_PATH, NAV_ITEMS } from "@/config/website.config";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Sections marked with this attribute keep the header away while they are on screen. */
const HIDE_SELECTOR = "[data-hide-header]";

/**
 * Floating header on every page: the wordmark (always a way back to Home), the page links and
 * "Book a demo". On phones the links fold into a menu.
 * It steps aside while a `data-hide-header` section is on screen, which is how the home hero
 * keeps its giant wordmark to itself.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [menu, setMenu] = useState({ open: false, pathname });

  // The menu belongs to the page it was opened on: navigating away closes it.
  const open = menu.open && menu.pathname === pathname;
  const closeMenu = () => setMenu({ open: false, pathname });

  // Show the header, unless a section on this page asks for it to stay away.
  useEffect(() => {
    const blocker = document.querySelector(HIDE_SELECTOR);
    if (!blocker) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(blocker);
    return () => observer.disconnect();
  }, [pathname]);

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

  return (
    <header
      className={cn(
        "fixed inset-x-16 top-12 z-50 transition-[translate,opacity] duration-700 ease-out-expo lg:top-16",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-[160%] opacity-0",
      )}
    >
      <div className="relative mx-auto max-w-1408">
        <div className="flex h-54 items-center justify-between rounded-full bg-white/75 pr-6 pl-22 shadow-[0_8px_30px_rgba(11,19,34,0.08)] ring-1 ring-ink/5 backdrop-blur-xl">
          <Link
            href={HOME_PATH}
            aria-label={`${APP_NAME} home`}
            onClick={closeMenu}
            className="fs-22 leading-none font-medium tracking-[-0.05em] text-ink transition-colors duration-300 hover:text-brand"
          >
            {APP_NAME}
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-30">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-3 fs-14 leading-none font-medium text-slate-strong transition-[background-size,color] duration-500 ease-out-expo hover:bg-[length:100%_1px] hover:text-ink aria-[current=page]:bg-[length:100%_1px] aria-[current=page]:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-6">
            <PillButton href={CONTACT_PATH} className="hidden lg:inline-flex">
              Book a demo
            </PillButton>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setMenu({ open: !open, pathname })}
              className="flex h-42 cursor-pointer items-center gap-8 rounded-full bg-ink px-18 fs-14 leading-none font-medium text-sky transition-colors duration-300 lg:hidden"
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
          </div>
        </div>

        {/* Phone menu: a card that unfolds under the bar. */}
        <div
          id="site-menu"
          inert={!open}
          className={cn(
            "absolute inset-x-0 top-full mt-8 origin-top r-24 bg-white/90 p-20 shadow-[0_18px_50px_rgba(11,19,34,0.14)] ring-1 ring-ink/5 backdrop-blur-xl transition-[opacity,scale,translate] duration-500 ease-out-expo lg:hidden",
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-8 scale-[0.97] opacity-0",
          )}
        >
          <nav aria-label="Main">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item, index) => (
                <li
                  key={item.href}
                  style={{ transitionDelay: open ? `${80 + index * 45}ms` : "0ms" }}
                  className={cn(
                    "border-b border-ink/8 transition-[opacity,translate] duration-500 ease-out-expo last:border-b-0",
                    open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
                  )}
                >
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    onClick={closeMenu}
                    className="flex items-center justify-between py-14 fs-30 leading-[1.1] tracking-[-0.045em] text-ink aria-[current=page]:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex pt-20" onClick={closeMenu}>
            <PillButton href={CONTACT_PATH}>Book a demo</PillButton>
          </div>
        </div>
      </div>
    </header>
  );
}
