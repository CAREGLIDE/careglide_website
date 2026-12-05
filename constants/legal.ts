import { CONTACT } from "@/config/website.config";
import type { LegalDocument, LegalTab } from "@/types";

/** Id of the block under the switcher: switching documents scrolls back to it. */
export const LEGAL_CONTENT_ID = "legal-content";

export const LEGAL_HERO = {
  badge: "Legal",
  headline: "Terms & privacy",
  body: "How CareGlide looks after your information, and the rules for using our website and apps. Each document starts with a summary in plain words.",
  questionsLabel: "Questions",
} as const;

export const LEGAL_PAGE = {
  switcherLabel: "Legal documents",
  updatedPrefix: "Last updated",
  contents: "On this page",
  questions: {
    heading: "Still have a question?",
    body: "Write to us and a person on the team will answer.",
    action: "Contact us",
  },
} as const;

/** The order of the switcher. The first is the default for /legal. */
export const LEGAL_TABS: LegalTab[] = ["privacy", "terms"];

/**
 * TODO(legal): this is the same working text as the mobile app (careglide_app,
 * screens/legal-document/content.ts), widened to cover the website and every CareGlide app.
 * Have it reviewed and approved before launch, and keep `updatedAt` in step with the app.
 */
export const LEGAL_DOCUMENTS: Record<LegalTab, LegalDocument> = {
  privacy: {
    tab: "privacy",
    label: "Privacy policy",
    title: "Privacy policy",
    description:
      "What information CareGlide collects, why, who can see it, how it is protected and the choices you have.",
    updatedAt: "2026-10-01",
    summaryTitle: "Your privacy, in plain words.",
    points: [
      {
        icon: "lock",
        title: "Encrypted",
        description: "Health data is encrypted when it is stored and when it moves.",
      },
      {
        icon: "users",
        title: "Shared only with the care team",
        description:
          "Your agency and the clinicians they assign. Patients control what family can see.",
      },
      {
        icon: "shield",
        title: "Never sold",
        description: "We never sell your data or use it for advertising.",
      },
      {
        icon: "file",
        title: "Your rights",
        description: "Download your data or ask for corrections at any time.",
      },
    ],
    sections: [
      {
        id: "who-we-are",
        heading: "Who we are",
        paragraphs: [
          "CareGlide is a care-coordination platform for home health. It connects patients, nurses, doctors and the agencies that employ them on one shared record, through our mobile app and web dashboards.",
          "This policy explains what information we collect through the CareGlide apps and this website, why we collect it, and the choices you have.",
        ],
      },
      {
        id: "information-we-collect",
        heading: "Information we collect",
        paragraphs: [
          "Account details such as your name, phone number, email address and role, provided by you or by the agency that invited you.",
          "Health and care information that you or your care team add: for example readings, symptoms, medications, visit notes, care plans and photos you choose to share.",
          "Basic device and usage information needed to keep accounts secure and the service working, such as app version, sign-in times and crash reports.",
          "If you contact us or subscribe to updates on this website, the details you send us, such as your name, email address and message.",
        ],
      },
      {
        id: "how-we-use-it",
        heading: "How we use it",
        paragraphs: [
          "To show each member of the care team the information they need to plan and deliver care, to send the reminders and messages people ask for, and to keep CareGlide secure and reliable.",
          "To answer messages sent through this website and, if you asked for them, to send product updates. You can unsubscribe at any time.",
          "We never sell personal information and never use it for advertising.",
        ],
      },
      {
        id: "who-can-see-it",
        heading: "Who can see your information",
        paragraphs: [
          "The home health agency providing care, and the nurses and doctors it assigns. Family members see only what the patient chooses to share, and the patient can change that at any time.",
          "Service providers that help us run CareGlide, such as hosting and messaging providers, under contracts that require them to protect the data and use it only for us.",
          "Authorities, when the law requires it.",
        ],
      },
      {
        id: "how-we-protect-it",
        heading: "How we protect it",
        paragraphs: [
          "Data is encrypted when it is stored and when it moves between your device and our servers. Access is limited to the people who need it to provide care or to run the service, and access is logged.",
        ],
      },
      {
        id: "this-website",
        heading: "This website",
        paragraphs: [
          "This website does not use advertising or cross-site tracking cookies. Your browser may store small settings the site needs to work.",
        ],
      },
      {
        id: "your-rights",
        heading: "Your rights",
        paragraphs: [
          "You can ask for a copy of your data, ask us to correct it, or ask us to delete your account. Some records may need to be kept by your agency for legal or clinical reasons; where that applies, we will tell you.",
        ],
      },
      {
        id: "changes",
        heading: "Changes to this policy",
        paragraphs: [
          "If we change this policy in a way that affects you, we will tell you in the app or by email before the change takes effect. The date at the top shows when it last changed.",
        ],
      },
      {
        id: "contact",
        heading: "Contact us",
        paragraphs: [`Questions about this policy? Write to ${CONTACT.email}.`],
      },
    ],
  },
  terms: {
    tab: "terms",
    label: "Terms of use",
    title: "Terms of use",
    description:
      "The rules for using the CareGlide website and apps: what the service is for, who is responsible for care, and how to use it safely.",
    updatedAt: "2026-10-01",
    summaryTitle: "Our terms, in plain words.",
    points: [
      {
        icon: "alert",
        title: "Not for emergencies",
        description:
          "CareGlide keeps people in touch with their care team. In an emergency, call 911.",
      },
      {
        icon: "building",
        title: "The agency provides the care",
        description: "Your agency and the clinicians they assign are responsible for care.",
      },
      {
        icon: "key",
        title: "Keep your account private",
        description: "Don’t share your sign-in. Tell us right away if something looks wrong.",
      },
      {
        icon: "refresh",
        title: "We’ll tell you about changes",
        description: "If these terms change in a way that affects you, we’ll let you know first.",
      },
    ],
    sections: [
      {
        id: "about-these-terms",
        heading: "About these terms",
        paragraphs: [
          "These terms explain the rules for using CareGlide: this website, the mobile app and the web dashboards. By creating an account or using the service you agree to them.",
          "Agencies that use CareGlide may also have a separate agreement with us. Where it differs from these terms, that agreement applies.",
        ],
      },
      {
        id: "not-for-emergencies",
        heading: "CareGlide is not for emergencies",
        paragraphs: [
          "CareGlide helps patients and care teams stay in touch between visits. It is not monitored around the clock. In an emergency, call 911 or your local emergency number.",
        ],
      },
      {
        id: "your-care",
        heading: "Responsibility for care",
        paragraphs: [
          "The home health agency and the clinicians it assigns are responsible for the care they provide and for the clinical decisions they make. CareGlide provides the tools they and their patients use to share information and communicate.",
        ],
      },
      {
        id: "your-account",
        heading: "Your account",
        paragraphs: [
          "Keep your sign-in details private, and tell us right away if you think someone else has used your account. You are responsible for activity on your account.",
          "Agencies are responsible for inviting the right people and for removing access when someone leaves.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "Acceptable use",
        paragraphs: [
          "Use CareGlide only for your own care, for care you are authorized to manage, or for your work with an agency. Do not try to access other people’s information, misuse the service or interfere with how it works.",
        ],
      },
      {
        id: "availability",
        heading: "Availability",
        paragraphs: [
          "We work to keep CareGlide available and reliable, but it may sometimes be unavailable for maintenance or for reasons outside our control. Keep the usual channels with your agency for anything urgent.",
        ],
      },
      {
        id: "changes",
        heading: "Changes to these terms",
        paragraphs: [
          "If we change these terms in a way that affects you, we will let you know in the app or by email before the changes take effect.",
        ],
      },
      {
        id: "contact",
        heading: "Contact us",
        paragraphs: [`Questions about these terms? Write to ${CONTACT.email}.`],
      },
    ],
  },
};
