import { cn } from "@/lib/utils";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

interface SideNavLinkProps {
  href: string;
  children: ReactNode;
  /** This is the page being viewed. */
  current: boolean;
  /** The wordmark: slightly larger, medium weight. */
  brand?: boolean;
  onClick?: () => void;
  onHover?: () => void;
  style?: CSSProperties;
}

/**
 * One row in the side navigation panel. The row itself has no background: the panel slides a
 * dark marker behind the current page and a soft highlight behind the hovered row (see
 * SideNav), and the row only moves its own text.
 */
export default function SideNavLink({
  href,
  children,
  current,
  brand = false,
  onClick,
  onHover,
  style,
}: SideNavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
      onMouseEnter={onHover}
      onFocus={onHover}
      style={style}
      className={cn(
        "group/link relative z-10 flex h-40 items-center r-12 px-14 leading-none whitespace-nowrap outline-offset-0",
        "transition-[color,opacity,translate,scale] duration-500 ease-out-expo active:scale-[0.96] active:duration-150",
        brand ? "fs-18 font-medium tracking-[-0.05em]" : "fs-14",
        current ? "text-white" : "text-ink/75 hover:text-ink",
      )}
    >
      {/* The dot grows in beside the label of the current page. */}
      <span
        aria-hidden
        className={cn(
          "block shrink-0 rounded-full bg-brand-bright transition-[width,height,margin,opacity] duration-500 ease-out-expo",
          current ? "mr-9 size-6 opacity-100" : "mr-0 size-0 opacity-0",
        )}
      />
      <span
        className={cn(
          "block transition-transform duration-500 ease-out-expo",
          !current && "group-hover/link:translate-x-4",
        )}
      >
        {children}
      </span>
    </Link>
  );
}
