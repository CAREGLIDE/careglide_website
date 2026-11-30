import FeaturedSection from "@/components/home/FeaturedSection";
import HeroSection from "@/components/home/HeroSection";
import PlatformSection from "@/components/home/PlatformSection";
import StatementSection from "@/components/home/StatementSection";
import CtaSection from "@/components/shared/CtaSection";
import PhotoPanel from "@/components/shared/PhotoPanel";
import { HOME_PEOPLE } from "@/constants/home";
import { PHOTOS } from "@/constants/photos";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatementSection />
      <PhotoPanel photo={PHOTOS.careTeam} eyebrow={HOME_PEOPLE.eyebrow} body={HOME_PEOPLE.body} />
      <PlatformSection />
      <FeaturedSection />
      <CtaSection />
    </>
  );
}
