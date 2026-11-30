export interface NavItemType {
  href: string;
  label: string;
}

/** A photo in public/images/photos. `position` is a CSS object-position for cropping. */
export interface PhotoType {
  src: string;
  alt: string;
  position?: string;
}

/** A silent background video in public/videos, with a poster shown until it loads. */
export interface VideoType {
  /** Describes the footage for screen readers. */
  label: string;
  desktop: { mp4: string; poster: string };
  /** Smaller, portrait-cropped file for phones. */
  mobile: { mp4: string; poster: string };
}

export type ButtonTone = "dark" | "light";

export type TagTone = "light" | "dark" | "white" | "brand";
