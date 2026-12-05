import { LEGAL_PATH } from "@/config/website.config";
import { LEGAL_TABS } from "@/constants/legal";
import type { LegalTab } from "@/types";

export function isLegalTab(value: string): value is LegalTab {
  return (LEGAL_TABS as string[]).includes(value);
}

/** The shareable address of one legal document, e.g. /legal/terms. */
export function legalPath(tab: LegalTab): string {
  return `${LEGAL_PATH}/${tab}`;
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

/** "2026-10-01" → "October 1, 2026". */
export function formatLegalDate(isoDate: string): string {
  return DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}
