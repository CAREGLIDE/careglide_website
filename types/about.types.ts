import type { PhotoType } from "./common.types";

/** One of the rules listed under "The values we work by". */
export interface AboutValue {
  title: string;
  body: string;
}

/** A group of people behind CareGlide, shown as a card in the Team section. */
export interface AboutTeamGroup {
  name: string;
  role: string;
  photo: PhotoType;
}

/** In-page link in the About intro (Story / Values / Team). */
export interface AboutTab {
  id: string;
  label: string;
}
