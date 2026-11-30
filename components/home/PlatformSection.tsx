import PillButton from "@/components/shared/PillButton";
import PlatformGrid from "@/components/shared/PlatformGrid";
import SectionHead from "@/components/shared/SectionHead";
import { PLATFORM_PATH } from "@/config/website.config";
import { HOME_PLATFORM } from "@/constants/home";
import { PLATFORM_ITEMS } from "@/constants/platform";

/** The six platform cards with a link to the Platform page. */
export default function PlatformSection() {
  return (
    <section className="bg-mist">
      <div className="mx-auto flex w-full max-w-1440 flex-col items-start gap-28 px-16 py-56 lg:px-60 lg:pt-72 lg:pb-88">
        <SectionHead title={HOME_PLATFORM.heading} note={HOME_PLATFORM.note} className="w-full" />
        <PlatformGrid items={PLATFORM_ITEMS} href={PLATFORM_PATH} className="w-full" />
        <div data-reveal className="flex w-full lg:justify-center lg:pt-36">
          <PillButton href={PLATFORM_PATH}>{HOME_PLATFORM.cta}</PillButton>
        </div>
      </div>
    </section>
  );
}
