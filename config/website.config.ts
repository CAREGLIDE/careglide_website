import type { NavItemType } from "@/types";

export const APP_NAME = "CareGlide";

/** One-line summary shown by search engines and in link previews. TODO: replace with the final copy. */
export const APP_DESCRIPTION =
  "CareGlide connects patients, nurses, doctors and home health agencies in one place.";

/** Brand colour for the browser UI and the installed-app splash screen. */
export const THEME_COLOR = "#045aef";

export const HOME_PATH = "/";

/** Header navigation. */
export const NAV_ITEMS: NavItemType[] = [];

/** Pages listed in sitemap.xml. Add every public page here. */
export const SITEMAP_PATHS: string[] = [HOME_PATH];
