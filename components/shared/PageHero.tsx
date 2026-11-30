import Photo from "@/components/shared/Photo";
import Tag from "@/components/shared/Tag";
import { enterDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { PhotoType } from "@/types";
import type { ReactNode } from "react";

interface PageHeroProps {
  /** Page name shown in the blue badge. */
  badge: string;
  headline: string;
  photo: PhotoType;
  /** Extra content under the headline, e.g. a button. */
  children?: ReactNode;
  /** Override the hero height (default: 600px mobile, 720px desktop). */
  className?: string;
  /** Override the copy block: position and width. */
  copyClassName?: string;
  /** Override the headline size. */
  headlineClassName?: string;
}

/** Photo hero for inner pages: badge and headline at the bottom left. */
export default function PageHero({
  badge,
  headline,
  photo,
  children,
  className,
  copyClassName,
  headlineClassName,
}: PageHeroProps) {
  return (
    <section className={cn("relative h-600 overflow-hidden bg-navy-soft lg:h-720", className)}>
      <Photo
        photo={photo}
        sizes="100vw"
        priority
        reveal={false}
        className="absolute inset-0 animate-settle-in"
      />
      {/* Keeps the white headline readable on any photo. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(11,19,34,0)_30%,rgba(11,19,34,0.62)_100%)]" />
      <div className="absolute inset-0 mx-auto max-w-1440">
        <div
          className={cn(
            "absolute bottom-24 left-16 flex w-361 max-w-[calc(100%-32rem/16)] flex-col items-start gap-14 lg:bottom-36 lg:left-32 lg:w-660",
            copyClassName,
          )}
        >
          <Tag tone="brand" className="animate-fade-up">
            {badge}
          </Tag>
          <h1
            style={enterDelay(120)}
            className={cn(
              "animate-fade-up fs-28 leading-[1.08] tracking-[-0.045em] text-white lg:fs-42",
              headlineClassName,
            )}
          >
            {headline}
          </h1>
          {children && (
            <div style={enterDelay(260)} className="animate-fade-up">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
