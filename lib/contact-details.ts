import { CONTACT, CONTACT_PLACEHOLDER } from "@/config/website.config";

export type ContactKind = keyof typeof CONTACT;

export interface ContactLine {
  /** The detail to show, or its placeholder while it has not been filled in. */
  value: string;
  /** Set only for a real phone number or email address. */
  href?: string;
}

/** One contact detail ready to render: the real value with its link, or the placeholder as text. */
export function getContactLine(kind: ContactKind): ContactLine {
  const value = CONTACT[kind];
  if (!value) return { value: CONTACT_PLACEHOLDER[kind] };
  if (kind === "email") return { value, href: `mailto:${value}` };
  if (kind === "phone") return { value, href: `tel:${value.replace(/[^+\d]/g, "")}` };
  return { value };
}
