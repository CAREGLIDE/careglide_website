import { revealDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { CareersBenefit, CareersBenefitTone } from "@/types";

interface BenefitCardProps {
  benefit: CareersBenefit;
  /** Position in the row, shown as 01, 02, 03. */
  index: number;
}

const TONES: Record<CareersBenefitTone, string> = {
  ink: "bg-ink text-white",
  sky: "bg-sky text-ink",
  brand: "bg-brand text-white",
};

/** A numbered benefit: the number on top, the title and one line about it at the bottom. */
export default function BenefitCard({ benefit, index }: BenefitCardProps) {
  return (
    <article
      data-reveal
      style={revealDelay(index * 90)}
      className={cn(
        "group flex min-h-218 flex-col items-start gap-8 overflow-hidden r-14 p-20",
        TONES[benefit.tone],
      )}
    >
      <p className="fs-12 leading-[1.1]">{String(index + 1).padStart(2, "0")}</p>
      <div aria-hidden className="min-h-100 flex-1" />
      <h3 className="fs-24 leading-[1.1] tracking-[-0.04em] transition-transform duration-500 ease-out-expo group-hover:-translate-y-4">
        {benefit.title}
      </h3>
      <p className="fs-14 leading-[1.1] transition-transform duration-500 ease-out-expo group-hover:-translate-y-4">
        {benefit.description}
      </p>
    </article>
  );
}
