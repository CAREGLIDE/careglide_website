import ArrowBadge from "@/components/shared/ArrowBadge";
import DashboardMock from "@/components/shared/DashboardMock";
import PhoneMock from "@/components/shared/PhoneMock";
import Tag from "@/components/shared/Tag";
import { revealDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { PlatformCardTone, PlatformItem } from "@/types";
import Image from "next/image";
import Link from "next/link";

interface PlatformCardProps {
  item: PlatformItem;
  href: string;
  /** Milliseconds to delay the scroll reveal (for staggering a grid). */
  delay?: number;
}

const TONES: Record<PlatformCardTone, { card: string; screen: string }> = {
  ink: { card: "bg-ink", screen: "bg-navy-screen" },
  brand: { card: "bg-brand", screen: "bg-navy-soft" },
  navy: { card: "bg-navy", screen: "bg-navy-soft" },
};

/** One app or service: a preview on top, its tags, audience and name underneath. */
export default function PlatformCard({ item, href, delay = 0 }: PlatformCardProps) {
  const tone = TONES[item.tone];
  const { media } = item;

  return (
    <Link
      href={href}
      data-reveal
      style={revealDelay(delay)}
      className={cn("group relative block h-420 overflow-hidden r-14 lg:h-460", tone.card)}
    >
      <div className={cn("absolute inset-x-0 top-0 h-328 overflow-hidden lg:h-368", tone.screen)}>
        <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.045]">
          {media.kind === "dashboard" && <DashboardMock data={media} />}
          {media.kind === "phone" && <PhoneMock data={media} />}
          {media.kind === "photo" && (
            <Image
              src={media.photo.src}
              alt={media.photo.alt}
              fill
              sizes="(min-width: 1024px) 31vw, 100vw"
              className="object-cover"
              style={{ objectPosition: media.photo.position }}
            />
          )}
        </div>
      </div>

      <div className="absolute top-14 left-14 flex gap-6">
        {item.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <p className="absolute top-352 left-18 fs-12 leading-[1.1] whitespace-nowrap text-on-card lg:top-392">
        {item.audience}
      </p>
      <h3 className="absolute top-372 left-18 fs-26 leading-[1.1] tracking-[-0.04em] whitespace-nowrap text-white lg:top-412">
        {item.title}
      </h3>
      <ArrowBadge className="absolute top-366 right-16 lg:top-406" />
    </Link>
  );
}
