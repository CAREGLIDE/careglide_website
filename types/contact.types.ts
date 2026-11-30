import type { ContactLine } from "@/lib/contact-details";

/** Types for the Contact page. */

export type ContactFieldName =
  "inquiryType" | "firstName" | "lastName" | "email" | "phone" | "organisation" | "message";

export type ContactFieldKind = "text" | "email" | "tel" | "textarea" | "select";

/** One field of the message form. */
export interface ContactField {
  name: ContactFieldName;
  label: string;
  kind: ContactFieldKind;
  /** "half" fields sit two to a row on desktop. */
  width: "full" | "half";
  required?: boolean;
  autoComplete?: string;
  /** Choices for a "select" field. */
  options?: string[];
}

export type ContactFormValues = Record<ContactFieldName, string>;

export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;

/**
 * What happened when a form was sent:
 * - "email-opened": the visitor's email app was opened with the message filled in
 * - "not-connected": there is nowhere to send it yet
 */
export type ContactSendStatus = "email-opened" | "not-connected";

/** A label and its value in the head-office card. */
export interface ContactDetail {
  label: string;
  line: ContactLine;
}
