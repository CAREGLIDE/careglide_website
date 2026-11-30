import PlatformExplorer from "@/components/platform/PlatformExplorer";
import CtaSection from "@/components/shared/CtaSection";
import PageHero from "@/components/shared/PageHero";
import { PHOTOS } from "@/constants/photos";
import { PLATFORM_HERO } from "@/constants/platform-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Four apps and two services on one patient record: the agency dashboard, nurse app, doctor dashboard, patient app, remote monitoring and DEEOICP letters.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        badge={PLATFORM_HERO.badge}
        headline={PLATFORM_HERO.headline}
        photo={PHOTOS.cliniciansTablet}
      />
      <PlatformExplorer />
      <CtaSection />
    </>
  );
}
