import { CONTACT_PATH } from "@/config/website.config";
import type { CareersBenefit, CareersOpening } from "@/types";

/** Id of the openings section, the target of "View openings". */
export const CAREERS_OPENINGS_ID = "openings";

export const CAREERS_HERO = {
  badge: "Careers",
  headline: "Build software that keeps care going after the nurse has left the house.",
} as const;

export const CAREERS_CULTURE = {
  eyebrow: "Team culture",
  heading: "Work with people who care about what happens to the patient next.",
  body: "We build close to the nurses, doctors and agencies who use CareGlide. We look for people who write plainly, listen carefully and finish what they start.",
  primary: "About",
  secondary: "View openings",
} as const;

export const CAREERS_SUPPORT = {
  heading: "Support that carries into the workday and beyond.",
  note: "How we work matters as much as what we build. Three things you can expect from the team.",
} as const;

export const CAREERS_BENEFITS: CareersBenefit[] = [
  {
    title: "Close to care",
    description: "You work alongside the clinicians who use it.",
    tone: "ink",
  },
  {
    title: "Flexible by default",
    description: "Remote-friendly, built around focused time.",
    tone: "sky",
  },
  {
    title: "Room to grow",
    description: "Real ownership, and people to learn from.",
    tone: "brand",
  },
];

export const CAREERS_ROLES = {
  heading: "Explore current openings with CareGlide.",
  apply: "Apply",
  joinPrompt: "Interested in joining the CareGlide team?",
  joinAction: "Send your CV",
} as const;

/**
 * Open roles. Add one entry per real opening; the list renders any number of them.
 * Until there are named roles, a single open application keeps the door open.
 */
export const CAREERS_OPENINGS: CareersOpening[] = [
  {
    title: "Open application",
    tags: ["Any team", "Remote", "Full-time"],
    href: CONTACT_PATH,
  },
];
