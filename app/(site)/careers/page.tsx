import BenefitsSection from "@/components/careers/BenefitsSection";
import CultureSection from "@/components/careers/CultureSection";
import OpeningsSection from "@/components/careers/OpeningsSection";
import CtaSection from "@/components/shared/CtaSection";
import PageHero from "@/components/shared/PageHero";
import { CAREERS_HERO } from "@/constants/careers";
import { PHOTOS } from "@/constants/photos";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build software that keeps care going after the nurse has left the house. See how the CareGlide team works and how to join it.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        badge={CAREERS_HERO.badge}
        headline={CAREERS_HERO.headline}
        photo={PHOTOS.teamCollaborating}
      />
      <CultureSection />
      <BenefitsSection />
      <OpeningsSection />
      <CtaSection className="pt-56 lg:pt-96" />
    </>
  );
}
