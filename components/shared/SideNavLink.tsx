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
  className?: string;
  style?: CSSProperties;
}

/**
 * One pill in the side navigation. Idle it is frosted white; on hover it turns light blue,
 * leans toward the page and its label rolls up; pressed it dips; the current page is dark with
 * a brand-blue dot.
 */
export default function SideNavLink({
  href,
  children,
  current,
  brand = false,
  onClick,
  className,
  style,
}: SideNavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
      style={style}
      className={cn(
        "group/link flex items-center rounded-full leading-none whitespace-nowrap ring-1 backdrop-blur-xl",
        "transition-[translate,opacity,scale,background-color,color,box-shadow] duration-500 ease-out-expo",
        "hover:-translate-x-6 active:scale-[0.94] active:duration-150",
        brand ? "h-40 px-16 fs-17 font-medium tracking-[-0.05em]" : "h-34 px-14 fs-13 font-medium",
        current
          ? "bg-ink text-sky shadow-[0_10px_30px_rgba(11,19,34,0.28)] ring-ink"
          : "bg-white/75 text-ink shadow-[0_6px_24px_rgba(11,19,34,0.08)] ring-ink/5 hover:bg-sky hover:shadow-[0_10px_30px_rgba(4,90,239,0.18)]",
        className,
      )}
    >
      {/* The dot grows in beside the label of the current page. */}
      <span
        aria-hidden
        className={cn(
          "block rounded-full bg-brand-bright transition-[width,height,margin,opacity] duration-500 ease-out-expo",
          current ? "mr-8 size-6 opacity-100" : "mr-0 size-0 opacity-0",
        )}
      />
      <span className="relative -my-[0.3em] block overflow-hidden py-[0.3em]">
        <span className="block transition-transform duration-500 ease-out-expo group-hover/link:-translate-y-[170%]">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-x-0 top-[0.3em] block translate-y-[170%] transition-transform duration-500 ease-out-expo group-hover/link:translate-y-0"
        >
          {children}
        </span>
      </span>
    </Link>
  );
}
