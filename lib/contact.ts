import { CONTACT } from "@/config/website.config";
import { CONTACT_ERRORS, CONTACT_FIELDS } from "@/constants/contact";
import type { ContactFormErrors, ContactFormValues, ContactSendStatus } from "@/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

/** Checks the message form. Returns an error per field that needs fixing (empty when all is well). */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  for (const field of CONTACT_FIELDS) {
    const value = values[field.name].trim();
    if (field.required && !value) {
      errors[field.name] = CONTACT_ERRORS.required;
    } else if (field.kind === "email" && value && !isValidEmail(value)) {
      errors[field.name] = CONTACT_ERRORS.email;
    }
  }

  return errors;
}

/** Opens the visitor's email app with a message to the company address. */
function openEmail(subject: string, body: string): ContactSendStatus {
  if (!CONTACT.email) return "not-connected";

  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = `mailto:${CONTACT.email}?${query}`;
  return "email-opened";
}

/**
 * Sends the message form.
 * TODO(backend): there is no API yet. Replace the body with the real request and return its
 * outcome; until then it hands the message to the visitor's email app (when CONTACT.email is set).
 */
export async function sendContactMessage(values: ContactFormValues): Promise<ContactSendStatus> {
  const name = `${values.firstName} ${values.lastName}`.trim();
  const lines = CONTACT_FIELDS.filter(
    (field) => field.name !== "message" && values[field.name].trim(),
  ).map((field) => `${field.label}: ${values[field.name].trim()}`);

  return openEmail(
    `${values.inquiryType || "Message"} from ${name}`,
    `${values.message.trim()}\n\n${lines.join("\n")}`,
  );
}

/**
 * Signs an email address up for product updates.
 * TODO(backend): replace with the real request, as in sendContactMessage.
 */
export async function subscribeToUpdates(email: string): Promise<ContactSendStatus> {
  return openEmail(
    "Subscribe to CareGlide updates",
    `Please add ${email.trim()} to CareGlide updates.`,
  );
}
