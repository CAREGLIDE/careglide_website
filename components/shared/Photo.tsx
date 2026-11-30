import Parallax from "@/components/shared/Parallax";
import { revealDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { PhotoType } from "@/types";
import Image from "next/image";

interface PhotoProps {
  photo: PhotoType;
  /** The `sizes` hint for next/image, e.g. "(min-width: 1024px) 30vw, 100vw". */
  sizes: string;
  /** Sets the frame: size, radius, position. */
  className?: string;
  /** Load eagerly (above-the-fold photos only). */
  priority?: boolean;
  /** Wipe the photo open when it scrolls into view. */
  reveal?: boolean;
  /** Milliseconds to delay the reveal. */
  delay?: number;
  /** Drift the photo slower than the page while scrolling. */
  parallax?: boolean;
}

/** A cropped photo that fills its frame, with optional reveal and parallax. */
export default function Photo({
  photo,
  sizes,
  className,
  priority = false,
  reveal = true,
  delay = 0,
  parallax = true,
}: PhotoProps) {
  const image = (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
      style={{ objectPosition: photo.position }}
    />
  );

  return (
    <div
      className={cn("relative overflow-hidden bg-sky-deep", className)}
      data-reveal={reveal ? "clip" : undefined}
      style={delay ? revealDelay(delay) : undefined}
    >
      {parallax ? (
        <Parallax className="absolute inset-0">{image}</Parallax>
      ) : (
        <div className="absolute inset-0">{image}</div>
      )}
    </div>
  );
}
