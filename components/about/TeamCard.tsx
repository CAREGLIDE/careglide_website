import Photo from "@/components/shared/Photo";
import { revealDelay } from "@/lib/motion";
import type { AboutTeamGroup } from "@/types";

interface TeamCardProps {
  group: AboutTeamGroup;
  /** Milliseconds to delay the scroll reveal (for staggering the row). */
  delay?: number;
}

/** A team group: a round thumbnail on mobile, a large photo on desktop, then name and role. */
export default function TeamCard({ group, delay = 0 }: TeamCardProps) {
  return (
    <li
      data-reveal
      style={revealDelay(delay)}
      className="group relative flex flex-col gap-2 overflow-hidden r-14 bg-white px-18 pt-90 pb-18 leading-[1.1] lg:pt-[100%]"
    >
      <Photo
        photo={group.photo}
        sizes="(min-width: 1024px) 30vw, 56px"
        reveal={false}
        parallax={false}
        className="absolute top-18 left-18 size-56 rounded-full transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.03] lg:inset-x-6 lg:top-6 lg:bottom-80 lg:size-auto lg:r-10"
      />
      <h3 className="fs-24 tracking-[-0.04em] whitespace-nowrap">{group.name}</h3>
      <p className="fs-14 whitespace-nowrap text-slate">{group.role}</p>
    </li>
  );
}
