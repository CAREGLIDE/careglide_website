import { PHOTOS } from "@/constants/photos";
import type { AboutTab, AboutTeamGroup, AboutValue } from "@/types";

export const ABOUT_INTRO = {
  badge: "About",
  headline:
    "CareGlide is built around one idea: a reading taken at the kitchen table should reach the person who can act on it, and the answer should come back to the patient.",
} as const;

/** Section ids, used by the intro tabs and the sections themselves. */
export const ABOUT_SECTION_IDS = {
  story: "story",
  values: "values",
  team: "team",
} as const;

export const ABOUT_TABS: AboutTab[] = [
  { id: ABOUT_SECTION_IDS.story, label: "Story" },
  { id: ABOUT_SECTION_IDS.values, label: "Values" },
  { id: ABOUT_SECTION_IDS.team, label: "Team" },
];

export const ABOUT_STORY = {
  eyebrow: "Our story",
  body: "A reading taken at the kitchen table should reach the person who can act on it, and the answer should come back to the patient. That loop is the whole product. We build for the handoffs in home health: patient to nurse, nurse to doctor, doctor to agency.",
  photo: PHOTOS.readingAtTable,
} as const;

export const ABOUT_VALUES_HEAD = {
  title: "The values we work by",
  note: "Four rules that decide what gets built and what gets left out.",
} as const;

export const ABOUT_VALUES: AboutValue[] = [
  {
    title: "Plain words first",
    body: "A patient should understand every screen without a glossary.",
  },
  {
    title: "One record, not four",
    body: "Every app reads and writes the same patient record.",
  },
  {
    title: "Works without a signal",
    body: "Homes have dead spots. Visits are saved on the phone and sync later.",
  },
  {
    title: "Software drafts, people decide",
    body: "CareGlide prepares letters and alerts. Nurses and doctors make the call.",
  },
];

export const ABOUT_TEAM_HEAD = {
  title: "Team",
  note: "Built by people from home health care and from software, working close to the nurses, doctors and agencies who use it.",
} as const;

/** The groups behind CareGlide. Swap for named people once the team page is ready. */
export const ABOUT_TEAM: AboutTeamGroup[] = [
  { name: "Clinical team", role: "Nurses and case managers", photo: PHOTOS.teamClinical },
  { name: "Product and engineering", role: "Designers and engineers", photo: PHOTOS.teamProduct },
  { name: "Agency partnerships", role: "Onboarding and support", photo: PHOTOS.teamCare },
];
