import { PHOTOS } from "@/constants/photos";
import type { PhotoType } from "@/types";

export const HOME_HERO = {
  /** The two halves of the wordmark part as the hero is scrolled. */
  wordmark: ["Care", "Glide"],
  headline: ["Care that", "stays", "with you."],
} as const;

export const HOME_STATEMENT = {
  heading: "One record. Four roles. Every handoff.",
  body: "Home health runs on handoffs. A reading taken at the kitchen table has to reach a nurse, a doctor and an agency before anything changes for the patient. CareGlide keeps every handoff on one record, so the next person always sees what the last one did.",
} as const;

export const HOME_PORTRAITS: PhotoType[] = [
  PHOTOS.nursePortrait,
  PHOTOS.patientAtHome,
  PHOTOS.nurseWithPatient,
];

export const HOME_PEOPLE = {
  eyebrow: "People first",
  body: "CareGlide is built around the people in a care plan: the patient at home, the nurse who visits, the doctor who decides and the agency that keeps it moving. Each one sees the same record, in the words their job needs.",
} as const;

export const HOME_PLATFORM = {
  heading: "The platform",
  note: "Four apps, one patient record",
  cta: "Explore the platform",
} as const;

export const HOME_FEATURED = {
  tags: ["Service", "Department of Labor program"],
  body: "Letters of medical necessity, drafted from visit notes and readings, checked by the case manager and signed by the doctor.",
  title: "DEEOICP letters",
  letter: {
    title: "Letter of Medical Necessity",
    body: "Mr. Carter’s blood pressure was above his range on 11 of 30 mornings. Visit notes on 9, 16 and 23 Sep record shortness of breath on the stairs. I am requesting 8 hours per day of skilled nursing care.",
    signature: "Amara Okafor, MD",
  },
} as const;
