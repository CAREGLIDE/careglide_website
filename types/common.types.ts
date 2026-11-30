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

export type ButtonTone = "dark" | "light";

export type TagTone = "light" | "dark" | "white" | "brand";
