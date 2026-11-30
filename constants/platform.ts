import { PHOTOS } from "@/constants/photos";
import type { PlatformFilterOption, PlatformItem } from "@/types";

/** The four apps and two services, in the order they appear on the Home and Platform pages. */
export const PLATFORM_ITEMS: PlatformItem[] = [
  {
    slug: "agency-dashboard",
    title: "Agency dashboard",
    audience: "For agencies",
    tags: ["Agency", "Web"],
    category: "web",
    tone: "ink",
    media: {
      kind: "dashboard",
      workspace: "Sunrise Home Health",
      nav: ["Home", "Patients", "Staff", "Doctors", "Agency rules"],
      heading: "Today",
      stats: [
        { label: "Patients", value: "128" },
        { label: "Visits today", value: "42" },
        { label: "Open alerts", value: "3" },
      ],
      rows: [
        { label: "M. Carter · Skilled nursing", value: "Visit done", status: "ok" },
        { label: "L. Park · Blood pressure", value: "Above range", status: "alert" },
        { label: "R. Diaz · Care plan", value: "Awaiting doctor", status: "warn" },
        { label: "J. Owens · Home health aide", value: "On the way", status: "ok" },
      ],
    },
  },
  {
    slug: "nurse-app",
    title: "Nurse app",
    audience: "For nurses and aides",
    tags: ["Nurse", "Mobile"],
    category: "mobile",
    tone: "brand",
    media: {
      kind: "phone",
      greeting: "Good morning, Dana",
      heading: "Today's visits",
      highlight: {
        label: "Next visit · 9:30",
        value: "Mr. Carter",
        note: "Vitals, wound care, notes",
      },
      rows: [
        { label: "11:00 · Mrs. Park", value: "Vitals", status: "warn" },
        { label: "13:30 · Mr. Diaz", value: "Medication", status: "ok" },
        { label: "15:00 · Ms. Owens", value: "Check-in", status: "ok" },
      ],
    },
  },
  {
    slug: "doctor-dashboard",
    title: "Doctor dashboard",
    audience: "For doctors",
    tags: ["Doctor", "Web"],
    category: "web",
    tone: "navy",
    media: {
      kind: "dashboard",
      workspace: "Dr. Amara Okafor",
      nav: ["Home", "Patients", "Alerts", "Letters", "Care plans"],
      heading: "Waiting for you",
      stats: [
        { label: "Alerts", value: "4" },
        { label: "Letters to sign", value: "2" },
        { label: "Plan changes", value: "5" },
      ],
      rows: [
        { label: "M. Carter · BP above range 3 days", value: "Review", status: "alert" },
        { label: "Letter of medical necessity", value: "Sign", status: "warn" },
        { label: "L. Park · Care plan change", value: "Approve", status: "warn" },
        { label: "R. Diaz · Nurse note", value: "Read", status: "ok" },
      ],
    },
  },
  {
    slug: "patient-app",
    title: "Patient app",
    audience: "For patients and families",
    tags: ["Patient", "Mobile"],
    category: "mobile",
    tone: "brand",
    media: {
      kind: "phone",
      greeting: "Hello, Marcus",
      heading: "This morning",
      highlight: { label: "Blood pressure", value: "128 / 82", note: "Inside your range" },
      rows: [
        { label: "Morning tablets", value: "Taken", status: "ok" },
        { label: "Nurse Dana", value: "9:30 today", status: "ok" },
        { label: "Message from Dr. Okafor", value: "New", status: "warn" },
      ],
    },
  },
  {
    slug: "remote-monitoring",
    title: "Remote monitoring",
    audience: "Readings against each patient’s own range",
    tags: ["Service", "Monitoring"],
    category: "services",
    tone: "navy",
    media: { kind: "photo", photo: PHOTOS.bloodPressureMonitor },
  },
  {
    slug: "deeoicp-letters",
    title: "DEEOICP letters",
    audience: "Drafted from the record",
    tags: ["Service", "DEEOICP"],
    category: "services",
    tone: "ink",
    media: { kind: "photo", photo: PHOTOS.doctorWriting },
  },
];

export const PLATFORM_FILTERS: PlatformFilterOption[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "services", label: "Services" },
];
