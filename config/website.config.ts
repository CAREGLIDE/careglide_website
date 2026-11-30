import type { NavItemType } from "@/types";

export const APP_NAME = "CareGlide";

/** One-line summary shown by search engines and in link previews. */
export const APP_DESCRIPTION =
  "CareGlide keeps every home health handoff on one record: one platform for patients, nurses, doctors and agencies.";

/** Brand colour for the browser UI and the installed-app splash screen. */
export const THEME_COLOR = "#045aef";

export const HOME_PATH = "/";
export const ABOUT_PATH = "/about";
export const PLATFORM_PATH = "/platform";
export const CAREERS_PATH = "/careers";
export const CONTACT_PATH = "/contact";

/** Site navigation (shown in the footer). */
export const NAV_ITEMS: NavItemType[] = [
  { href: HOME_PATH, label: "Home" },
  { href: ABOUT_PATH, label: "About" },
  { href: PLATFORM_PATH, label: "Platform" },
  { href: CAREERS_PATH, label: "Careers" },
  { href: CONTACT_PATH, label: "Contact" },
];

/** Pages listed in sitemap.xml. Add every public page here. */
export const SITEMAP_PATHS: string[] = NAV_ITEMS.map((item) => item.href);

/**
 * Company contact details. TODO: fill these in.
 * An empty value is simply not shown, so nothing made-up reaches the live site.
 */
export const CONTACT: { address: string; phone: string; email: string } = {
  address: "",
  phone: "",
  email: "",
};

/** Social profiles. TODO: add the real URLs. Links without a URL are not shown. */
export const SOCIAL_LINKS: NavItemType[] = [
  { href: "", label: "LinkedIn" },
  { href: "", label: "Instagram" },
  { href: "", label: "YouTube" },
];

/** Terms and privacy page. TODO: add the page, then set its path. */
export const LEGAL_PATH: string = "";
