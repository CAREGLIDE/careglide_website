/** Types for the Terms and privacy page. */

/** The two documents on the page. Each is its own shareable address: /legal/<tab>. */
export type LegalTab = "privacy" | "terms";

/** Icons available to the plain-words summary cards. */
export type LegalIcon =
  "lock" | "users" | "shield" | "file" | "alert" | "building" | "key" | "refresh";

/** One card of the plain-words summary. */
export interface LegalPoint {
  icon: LegalIcon;
  title: string;
  description: string;
}

/** One numbered section of the full document. `id` is its anchor (/legal/privacy#your-rights). */
export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  tab: LegalTab;
  /** Label in the switcher. */
  label: string;
  /** Page title and the heading of the full document. */
  title: string;
  /** Search and link-preview description. */
  description: string;
  /** ISO date (YYYY-MM-DD). Keep it in step with the mobile app's config/legal.ts. */
  updatedAt: string;
  summaryTitle: string;
  points: LegalPoint[];
  sections: LegalSection[];
}
