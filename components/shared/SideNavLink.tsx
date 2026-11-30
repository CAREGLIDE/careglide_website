import { cn } from "@/lib/utils";
import Link from "next/link";
import type { CSSProperties, FocusEvent, ReactNode } from "react";

interface SideNavLinkProps {
  href: string;
  children: ReactNode;
  /** This is the page being viewed (or the one just clicked). */
  current: boolean;
  /** This row is at the centre of the wheel. */
  centred: boolean;
  /** The wordmark: tighter tracking, like the logo. */
  brand?: boolean;
  onClick?: () => void;
  /** Called when the row is reached with the keyboard (not when it is clicked). */
  onKeyboardFocus?: () => void;
  /** Position on the wheel, set by SideNav. */
  style?: CSSProperties;
}

/**
 * One item hanging off the navigation's rail: its label, then a short arm reaching the rail,
 * ending in a knot. The current page is bolder, brand blue, and its knot is a filled dot.
 * On hover the label leans away from the rail, turns blue and its arm reaches out.
 * The soft white glow keeps the label readable where the glass sits over a dark photo.
 */
export default function SideNavLink({
  href,
  children,
  current,
  centred,
  brand = false,
  onClick,
  onKeyboardFocus,
  style,
}: SideNavLinkProps) {
  // A mouse press also focuses the link. Turning the wheel then would move the row out from
  // under the pointer before the click lands, so only keyboard focus turns it.
  const onFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.matches(":focus-visible")) onKeyboardFocus?.();
  };

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
      onFocus={onFocus}
      style={style}
      className={cn(
        "group/link absolute top-1/2 right-0 flex h-40 origin-right items-center gap-10 pl-18 leading-none whitespace-nowrap",
        "[text-shadow:0_0_18px_rgb(255,255,255),0_0_8px_rgba(255,255,255,0.95),0_0_2px_rgba(255,255,255,0.9)]",
        "transition-[transform,opacity,color] duration-700 ease-out-expo will-change-transform",
        current ? "text-brand" : "text-ink hover:text-brand",
      )}
    >
      <span
        className={cn(
          "block transition-[translate,scale] duration-500 ease-out-expo group-hover/link:-translate-x-3 group-active/link:scale-[0.94] group-active/link:duration-150",
          brand ? "fs-23 tracking-[-0.05em]" : "fs-19 tracking-[-0.02em]",
          current || brand ? "font-medium" : "font-normal",
        )}
      >
        {children}
      </span>
      {/* The arm: reaches out when the row is at the centre of the wheel, or hovered. */}
      <span
        aria-hidden
        className={cn(
          "block h-px origin-right bg-current transition-[width,opacity] duration-700 ease-out-expo",
          centred || current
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
            ? "-mr-3 size-8 bg-brand shadow-[0_0_0_4px_rgba(4,90,239,0.18)]"
            : "-mr-2 size-5 bg-white/70 shadow-[inset_0_0_0_1px_rgba(11,19,34,0.45)]",
        )}
      />
    </Link>
  );
}
