"use client";

import PlatformGrid from "@/components/shared/PlatformGrid";
import SectionHead from "@/components/shared/SectionHead";
import { CONTACT_PATH } from "@/config/website.config";
import { PLATFORM_FILTERS, PLATFORM_ITEMS } from "@/constants/platform";
import { PLATFORM_DISCOVER } from "@/constants/platform-page";
import { cn } from "@/lib/utils";
import type { PlatformFilter } from "@/types";
import { useState } from "react";

/** The platform cards with their All / Web / Mobile / Services filter. */
export default function PlatformExplorer() {
  const [filter, setFilter] = useState<PlatformFilter>("all");
  const items = PLATFORM_ITEMS.filter((item) => filter === "all" || item.category === filter);

  return (
    <section className="mx-auto flex w-full max-w-1440 flex-col items-start gap-28 px-16 py-56 lg:px-60 lg:py-96">
      <div data-reveal role="group" aria-label="Filter the platform" className="flex gap-6">
        {PLATFORM_FILTERS.map((option) => {
          const active = option.value === filter;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option.value)}
              className={cn(
                "cursor-pointer rounded-full px-11 py-6 fs-12 leading-none font-medium whitespace-nowrap transition-colors duration-300",
                active ? "bg-ink text-sky" : "bg-mist text-ink hover:bg-sky",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <SectionHead
        title={PLATFORM_DISCOVER.heading}
        note={PLATFORM_DISCOVER.note}
        className="w-full"
        titleClassName="lg:leading-[1.04]"
        noteClassName="lg:w-420 lg:text-slate-strong lg:leading-normal"
      />
      {/* Keyed by filter so the cards animate in again when it changes. */}
      <PlatformGrid key={filter} items={items} href={CONTACT_PATH} className="w-full" />
    </section>
  );
}
