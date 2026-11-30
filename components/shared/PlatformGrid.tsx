import PlatformCard from "@/components/shared/PlatformCard";
import { cn } from "@/lib/utils";
import type { PlatformItem } from "@/types";

interface PlatformGridProps {
  items: PlatformItem[];
  /** Where each card links to. */
  href: string;
  className?: string;
}

/** Platform cards: one column on mobile, three on desktop. */
export default function PlatformGrid({ items, href, className }: PlatformGridProps) {
  return (
    <div className={cn("grid gap-28 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-14", className)}>
      {items.map((item, index) => (
        <PlatformCard key={item.slug} item={item} href={href} delay={(index % 3) * 90} />
      ))}
    </div>
  );
}
