import RevealText from "@/components/shared/RevealText";
import { cn } from "@/lib/utils";

interface SectionHeadProps {
  title: string;
  /** Short line shown under the title on mobile and to its right on desktop. */
  note?: string;
  className?: string;
  titleClassName?: string;
  noteClassName?: string;
}

/** Section title with an optional side note. */
export default function SectionHead({
  title,
  note,
  className,
  titleClassName,
  noteClassName,
}: SectionHeadProps) {
  return (
    <div
      className={cn("flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between", className)}
    >
      <RevealText
        as="h2"
        className={cn(
          "fs-32 leading-[1.04] tracking-[-0.05em] lg:fs-48 lg:leading-[1.02]",
          titleClassName,
        )}
      >
        {title}
      </RevealText>
      {note && (
        <p
          data-reveal
          className={cn(
            "fs-15 leading-normal text-slate-strong lg:leading-[1.1] lg:text-slate",
            noteClassName,
          )}
        >
          {note}
        </p>
      )}
    </div>
  );
}
