"use client";

import { LEGAL_CONTENT_ID, LEGAL_DOCUMENTS, LEGAL_PAGE, LEGAL_TABS } from "@/constants/legal";
import { legalPath } from "@/lib/legal";
import { scrollToElement } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The privacy / terms switcher. Each tab is a link to its own address, so any view can be shared.
 * It sticks to the top while reading; switching brings the new document's start into view.
 */
export default function LegalTabs() {
  const pathname = usePathname();
  const activeIndex = Math.max(
    LEGAL_TABS.findIndex((tab) => pathname === legalPath(tab)),
    0,
  );

  const handleSwitch = () => {
    const content = document.getElementById(LEGAL_CONTENT_ID);
    // Only scroll back when the visitor is already past the start of the document.
    if (content && content.getBoundingClientRect().top < 0) scrollToElement(content);
  };

  return (
    <div className="pointer-events-none sticky top-12 z-30 -mt-28 lg:top-20">
      <div className="mx-auto w-full max-w-1440 px-16 lg:px-60">
        <nav
          aria-label={LEGAL_PAGE.switcherLabel}
          className="pointer-events-auto relative inline-grid grid-cols-2 r-999 bg-white/80 p-4 shadow-[0_1rem_2.5rem_-1rem_rgba(11,19,34,0.28)] ring-1 ring-sky-deep/70 backdrop-blur-[14px] backdrop-saturate-[1.6]"
        >
          {/* The dark pill glides under the active tab. */}
          <span
            aria-hidden
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
            className="absolute top-4 bottom-4 left-4 w-[calc(50%-0.25rem)] r-999 bg-ink transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
          />
          {LEGAL_TABS.map((tab, index) => {
            const active = index === activeIndex;
            return (
              <Link
                key={tab}
                href={legalPath(tab)}
                scroll={false}
                aria-current={active ? "page" : undefined}
                onClick={handleSwitch}
                className={cn(
                  "relative z-10 min-w-136 r-999 px-20 py-13 text-center fs-14 leading-none font-medium whitespace-nowrap transition-colors duration-500 lg:min-w-168 lg:px-24 lg:py-15 lg:fs-15",
                  active ? "text-white" : "text-slate-strong hover:text-ink",
                )}
              >
                {LEGAL_DOCUMENTS[tab].label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
