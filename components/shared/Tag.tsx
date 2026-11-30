import { cn } from "@/lib/utils";
import type { TagTone } from "@/types";
import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  tone?: TagTone;
  className?: string;
}

const TONES: Record<TagTone, string> = {
  light: "bg-mist text-ink",
  dark: "bg-ink text-sky",
  white: "bg-white text-ink",
  brand: "bg-brand text-white",
};

/** Small rounded label: card tags, page badges, filters. */
export default function Tag({ children, tone = "light", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-start rounded-full px-11 py-6 fs-12 leading-none font-medium whitespace-nowrap",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
