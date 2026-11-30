import ContactSection from "@/components/contact/ContactSection";
import PageHero from "@/components/shared/PageHero";
import PillButton from "@/components/shared/PillButton";
import { CONTACT_FORM_ID, CONTACT_HERO } from "@/constants/contact";
import { PHOTOS } from "@/constants/photos";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with CareGlide, or book a 30-minute walkthrough of the agency, nurse, doctor and patient apps.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge={CONTACT_HERO.badge}
        headline={CONTACT_HERO.headline}
        photo={PHOTOS.videoCall}
      >
        <PillButton href={`#${CONTACT_FORM_ID}`} tone="light">
          {CONTACT_HERO.cta}
        </PillButton>
      </PageHero>
      <ContactSection />
    </>
  );
}
