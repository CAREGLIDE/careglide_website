import { cn } from "@/lib/utils";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

interface SideNavLinkProps {
  href: string;
  children: ReactNode;
  /** This is the page being viewed. */
  current: boolean;
  /** This row is at the centre of the wheel. */
  focused: boolean;
  /** The wordmark: tighter tracking, like the logo. */
  brand?: boolean;
  onClick?: () => void;
  /** Keyboard focus turns the wheel to this row. */
  onFocus?: () => void;
  /** Position on the wheel, set by SideNav. */
  style?: CSSProperties;
}

/**
 * One item hanging off the navigation's rail: its label, then a short arm reaching the rail,
 * ending in a knot. The current page is bolder, brand blue, and its knot is a filled dot.
 * On hover the label leans away from the rail, turns blue and its arm reaches out.
 */
export default function SideNavLink({
  href,
  children,
  current,
  focused,
  brand = false,
  onClick,
  onFocus,
  style,
}: SideNavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
      onFocus={onFocus}
      style={style}
      className={cn(
        "group/link absolute top-1/2 right-0 flex h-36 origin-right items-center gap-10 pl-16 leading-none whitespace-nowrap",
        "transition-[transform,opacity,color] duration-700 ease-out-expo will-change-transform",
        current ? "text-brand" : "text-ink hover:text-brand",
      )}
    >
      <span
        className={cn(
          "block transition-[translate,scale,font-weight] duration-500 ease-out-expo group-hover/link:-translate-x-3 group-active/link:scale-[0.94] group-active/link:duration-150",
          brand ? "fs-17 tracking-[-0.05em]" : "fs-15 tracking-[-0.01em]",
          current || brand ? "font-medium" : "font-normal",
        )}
      >
        {children}
      </span>
      {/* The arm: grows when the row is at the centre of the wheel. */}
      <span
        aria-hidden
        className={cn(
          "block h-px origin-right bg-current transition-[width,opacity] duration-700 ease-out-expo",
          focused
            ? "w-18 opacity-60"
            : "w-9 opacity-30 group-hover/link:w-18 group-hover/link:opacity-60",
        )}
      />
      {/* The knot on the rail: a filled dot for the current page, a small ring otherwise. */}
      <span
        aria-hidden
        className={cn(
          "block shrink-0 rounded-full transition-[width,height,background-color,box-shadow,margin] duration-700 ease-out-expo",
          current
            ? "-mr-3 size-7 bg-brand shadow-[0_0_0_4px_rgba(4,90,239,0.16)]"
            : "-mr-2 size-5 bg-white/70 shadow-[inset_0_0_0_1px_rgba(11,19,34,0.45)]",
        )}
      />
    </Link>
  );
}
