import { revealDelay } from "@/lib/motion";
import type { AboutValue } from "@/types";

interface ValueCardProps {
  value: AboutValue;
  /** Position in the list, starting at 0. Shown as "01." and used to stagger the reveal. */
  index: number;
}

/** One value: a rule line, its number, the title and a one-line explanation. */
export default function ValueCard({ value, index }: ValueCardProps) {
  return (
    <li data-reveal style={revealDelay(index * 90)} className="flex flex-col gap-10">
      <span aria-hidden className="h-px w-full bg-[#e3e7ee]" />
      <span className="fs-13 leading-[1.1] text-slate">{String(index + 1).padStart(2, "0")}.</span>
      <h3 className="fs-24 leading-[1.1] tracking-[-0.04em]">{value.title}</h3>
      <p className="fs-15 leading-normal text-slate-strong">{value.body}</p>
    </li>
  );
}
