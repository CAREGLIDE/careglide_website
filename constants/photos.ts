import type { PhotoType } from "@/types";

/**
 * Photos used across the site (public/images/photos).
 * The home hero comes from the Figma file; the rest are free stock photos from Unsplash
 * (see README "Photos"). Swap a file or an entry here to change a photo everywhere.
 */
export const PHOTOS = {
  heroHome: {
    src: "/images/photos/hero-home.png",
    alt: "Two clinicians reviewing a patient record on a tablet",
    position: "50% 30%",
  },
  nursePortrait: {
    src: "/images/photos/nurse-portrait.jpg",
    alt: "A nurse in scrubs laughing",
    position: "50% 20%",
  },
  patientAtHome: {
    src: "/images/photos/patient-at-home.jpg",
    alt: "An older man sitting at home by the window",
    position: "50% 25%",
  },
  nurseWithPatient: {
    src: "/images/photos/nurse-with-patient.jpg",
    alt: "A clinician talking with an older patient",
    position: "40% 30%",
  },
  careTeam: {
    src: "/images/photos/care-team.jpg",
    alt: "A care team in scrubs standing together on a staircase",
    position: "50% 60%",
  },
  homeVisit: {
    src: "/images/photos/home-visit.jpg",
    alt: "A nurse in scrubs talking with an older patient during a visit",
  },
  readingAtTable: {
    src: "/images/photos/reading-at-table.jpg",
    alt: "A blood pressure reading being taken at a table at home",
    position: "70% 50%",
  },
  cliniciansTablet: {
    src: "/images/photos/clinicians-tablet.jpg",
    alt: "Two clinicians looking at a tablet together",
    position: "50% 30%",
  },
  teamCollaborating: {
    src: "/images/photos/team-collaborating.jpg",
    alt: "A product team working through designs around a table",
    position: "50% 35%",
  },
  teamAtTable: {
    src: "/images/photos/team-at-table.jpg",
    alt: "Three colleagues laughing together at a table",
  },
  videoCall: {
    src: "/images/photos/video-call.jpg",
    alt: "A woman waving on a video call",
    position: "70% 40%",
  },
  bloodPressureMonitor: {
    src: "/images/photos/blood-pressure-monitor.jpg",
    alt: "A home blood pressure monitor showing a reading",
  },
  doctorWriting: {
    src: "/images/photos/doctor-writing.jpg",
    alt: "A doctor writing on a patient's chart",
  },
  teamClinical: {
    src: "/images/photos/team-clinical.jpg",
    alt: "Two nurses in scrubs standing side by side",
    position: "50% 15%",
  },
  teamProduct: {
    src: "/images/photos/team-product.jpg",
    alt: "Four colleagues gathered around a laptop",
  },
  teamCare: {
    src: "/images/photos/team-care.jpg",
    alt: "A caregiver helping an older woman at home",
  },
} satisfies Record<string, PhotoType>;
