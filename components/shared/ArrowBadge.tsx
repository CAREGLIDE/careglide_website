import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

/** White circle with an arrow. Put it inside a `group`: the arrow flies through on hover. */
export default function ArrowBadge({ className }: { className?: string }) {
  const arrow = "size-16 ease-out-expo transition-transform duration-500";

  return (
    <span
      aria-hidden
      className={cn(
        "relative flex size-36 items-center justify-center overflow-hidden rounded-full bg-white text-ink",
        className,
      )}
    >
      <ArrowUpRight
        strokeWidth={1.75}
        className={cn(arrow, "group-hover:translate-x-[160%] group-hover:-translate-y-[160%]")}
      />
      <ArrowUpRight
        strokeWidth={1.75}
        className={cn(
          arrow,
          "absolute -translate-x-[160%] translate-y-[160%] group-hover:translate-x-0 group-hover:translate-y-0",
        )}
      />
    </span>
  );
}
