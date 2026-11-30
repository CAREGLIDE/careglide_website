import PillButton from "@/components/shared/PillButton";
import Tag from "@/components/shared/Tag";
import { CAREERS_ROLES } from "@/constants/careers";
import { revealDelay } from "@/lib/motion";
import type { CareersOpening } from "@/types";

interface OpeningCardProps {
  opening: CareersOpening;
  /** Milliseconds to delay the scroll reveal (for staggering the list). */
  delay?: number;
}

/** One open role: its title and tags, with an Apply button. */
export default function OpeningCard({ opening, delay = 0 }: OpeningCardProps) {
  return (
    <li
      data-reveal
      style={revealDelay(delay)}
      className="flex flex-col items-start gap-16 r-14 bg-white px-24 py-20 transition-shadow duration-500 ease-out-expo hover:shadow-[0_18px_40px_rgba(11,19,34,0.08)] lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex flex-col items-start gap-8">
        <h3 className="fs-24 leading-[1.1] tracking-[-0.04em]">{opening.title}</h3>
        <div className="flex flex-wrap gap-6">
          {opening.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
      <PillButton href={opening.href}>{CAREERS_ROLES.apply}</PillButton>
    </li>
  );
}
