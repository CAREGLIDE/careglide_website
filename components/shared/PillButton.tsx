import { cn } from "@/lib/utils";
import type { ButtonTone } from "@/types";
import Link from "next/link";
import type { ReactNode } from "react";

interface PillButtonProps {
  children: ReactNode;
  /** Renders a link. Leave it out for a `<button>`. */
  href?: string;
  tone?: ButtonTone;
  type?: "button" | "submit";
  className?: string;
}

const TONES: Record<ButtonTone, string> = {
  dark: "bg-ink text-sky hover:bg-brand hover:text-white",
  light: "bg-sky text-ink hover:bg-white",
};

/** The rounded pill used for every call to action. The label rolls up on hover. */
export default function PillButton({
  children,
  href,
  tone = "dark",
  type = "button",
  className,
}: PillButtonProps) {
  const classes = cn(
    "group/pill fs-14 inline-flex shrink-0 cursor-pointer items-start rounded-full px-22 py-14 leading-none font-medium whitespace-nowrap transition-colors duration-300",
    TONES[tone],
    className,
  );

  const label = (
    <span className="relative -my-[0.25em] block overflow-hidden py-[0.25em]">
      <span className="block transition-transform duration-500 ease-out-expo group-hover/pill:-translate-y-[160%]">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-x-0 top-[0.25em] block translate-y-[160%] transition-transform duration-500 ease-out-expo group-hover/pill:translate-y-0"
      >
        {children}
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {label}
    </button>
  );
}
