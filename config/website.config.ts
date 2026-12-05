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
/** Terms and privacy. Each document lives at LEGAL_PATH/<tab>; the bare path opens the privacy policy. */
export const LEGAL_PATH = "/legal";
export const PRIVACY_PATH = `${LEGAL_PATH}/privacy`;
export const TERMS_PATH = `${LEGAL_PATH}/terms`;

/** Site navigation (shown in the footer). */
export const NAV_ITEMS: NavItemType[] = [
  { href: HOME_PATH, label: "Home" },
  { href: ABOUT_PATH, label: "About" },
  { href: PLATFORM_PATH, label: "Platform" },
  { href: CAREERS_PATH, label: "Careers" },
  { href: CONTACT_PATH, label: "Contact" },
];

/** Pages listed in sitemap.xml. Add every public page here. */
export const SITEMAP_PATHS: string[] = [
  ...NAV_ITEMS.map((item) => item.href),
  PRIVACY_PATH,
  TERMS_PATH,
];

/**
 * Company contact details, shown in the footer and on the Contact page.
 * If a value is emptied, the site shows the matching CONTACT_PLACEHOLDER as plain text (no link).
 */
export const CONTACT: { address: string; phone: string; email: string } = {
  address: "Santa Fe, NM USA",
  phone: "+1 (505) 900-1159",
  email: "info@careglide.ai",
};

/** Stand-ins from the Figma design, shown while a contact detail is still empty. */
export const CONTACT_PLACEHOLDER: typeof CONTACT = {
  address: "[Office address]",
  phone: "[Phone]",
  email: "[Email]",
};

/** Social profiles. TODO: add the real URLs. A profile without a URL is shown as plain text. */
export const SOCIAL_LINKS: NavItemType[] = [
  { href: "", label: "LinkedIn" },
  { href: "", label: "Instagram" },
  { href: "", label: "YouTube" },
];
