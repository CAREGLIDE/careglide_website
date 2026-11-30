import IntroSection from "@/components/about/IntroSection";
import TeamSection from "@/components/about/TeamSection";
import ValuesSection from "@/components/about/ValuesSection";
import CtaSection from "@/components/shared/CtaSection";
import PhotoPanel from "@/components/shared/PhotoPanel";
import { ABOUT_SECTION_IDS, ABOUT_STORY } from "@/constants/about";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "CareGlide is built around one idea: a reading taken at home should reach the person who can act on it, and the answer should come back to the patient.",
};

export default function AboutPage() {
  return (
    <>
      <IntroSection />
      <div id={ABOUT_SECTION_IDS.story}>
        <PhotoPanel
          photo={ABOUT_STORY.photo}
          eyebrow={ABOUT_STORY.eyebrow}
          body={ABOUT_STORY.body}
        />
      </div>
      <ValuesSection />
      <TeamSection />
      <CtaSection className="pt-96" />
    </>
  );
}
