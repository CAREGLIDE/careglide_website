import type { ContactField, ContactFormValues, ContactSendStatus } from "@/types";

/** Id of the message form card: the hero button scrolls to it. */
export const CONTACT_FORM_ID = "message";

export const CONTACT_HERO = {
  badge: "Contact",
  headline: "Get in touch, or book a 30-minute walkthrough of all four apps.",
  cta: "Send a message",
} as const;

export const CONTACT_OFFICE = {
  eyebrow: "Head office",
  labels: { address: "Address", email: "Email", phone: "Phone", follow: "Follow" },
  /** Shown while no contact details are set in config/website.config.ts. */
  fallback: "Use the form and the right person will get back to you.",
} as const;

export const CONTACT_FORM = {
  eyebrow: "General inquiries",
  heading: "Send us a message.",
  submit: "Submit",
  selectPlaceholder: "Choose one",
} as const;

export const CONTACT_INQUIRY_TYPES: string[] = [
  "Book a demo",
  "Agency partnership",
  "Careers",
  "Press",
  "Something else",
];

export const CONTACT_FIELDS: ContactField[] = [
  {
    name: "inquiryType",
    label: "Inquiry type",
    kind: "select",
    width: "full",
    options: CONTACT_INQUIRY_TYPES,
  },
  {
    name: "firstName",
    label: "First name",
    kind: "text",
    width: "half",
    required: true,
    autoComplete: "given-name",
  },
  {
    name: "lastName",
    label: "Last name",
    kind: "text",
    width: "half",
    autoComplete: "family-name",
  },
  {
    name: "email",
    label: "Email address",
    kind: "email",
    width: "half",
    required: true,
    autoComplete: "email",
  },
  { name: "phone", label: "Phone number", kind: "tel", width: "half", autoComplete: "tel" },
  {
    name: "organisation",
    label: "Organisation",
    kind: "text",
    width: "full",
    autoComplete: "organization",
  },
  { name: "message", label: "How can we help?", kind: "textarea", width: "full", required: true },
];

export const CONTACT_EMPTY_VALUES: ContactFormValues = {
  inquiryType: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  organisation: "",
  message: "",
};

export const CONTACT_ERRORS = {
  required: "This field is needed.",
  email: "Enter a valid email address.",
} as const;

/** What the visitor is told after pressing Submit or Subscribe. */
export const CONTACT_SEND_MESSAGES: Record<ContactSendStatus, string> = {
  "email-opened": "Your email app has opened with the message ready. Press send there to reach us.",
  "not-connected": "Sending isn't connected yet, so this was not sent. Please try again soon.",
};

export const CONTACT_UPDATES = {
  eyebrow: "Updates",
  heading: "Receive CareGlide updates.",
  body: "Product news, a few times a year.",
  label: "Email address",
  placeholder: "you@example.com",
  submit: "Subscribe",
} as const;
