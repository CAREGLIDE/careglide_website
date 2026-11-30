import Photo from "@/components/shared/Photo";
import PillButton from "@/components/shared/PillButton";
import RevealText from "@/components/shared/RevealText";
import { ABOUT_PATH } from "@/config/website.config";
import { CAREERS_CULTURE, CAREERS_OPENINGS_ID } from "@/constants/careers";
import { PHOTOS } from "@/constants/photos";
import { revealDelay } from "@/lib/motion";

/** Team culture: a photo beside (desktop) or above (mobile) the statement and two buttons. */
export default function CultureSection() {
  return (
    <section className="mx-auto w-full max-w-1440 px-16 py-56 lg:px-60 lg:py-96">
      <div className="flex flex-col gap-56 lg:flex-row lg:items-center">
        <Photo
          photo={PHOTOS.teamAtTable}
          sizes="(min-width: 1024px) 44vw, 100vw"
          className="h-380 w-full r-14 lg:h-580 lg:w-632 lg:shrink-0"
        />
        <div className="flex flex-col items-start gap-18 lg:w-632 lg:shrink-0">
          <p data-reveal className="fs-15 leading-[1.1] text-slate">
            {CAREERS_CULTURE.eyebrow}
          </p>
          <RevealText as="h2" className="fs-30 leading-[1.04] tracking-[-0.05em] lg:fs-48">
            {CAREERS_CULTURE.heading}
          </RevealText>
          <RevealText className="fs-17 leading-normal text-slate-strong lg:w-480">
            {CAREERS_CULTURE.body}
          </RevealText>
          <div data-reveal style={revealDelay(120)} className="flex gap-10">
            <PillButton href={ABOUT_PATH}>{CAREERS_CULTURE.primary}</PillButton>
            <PillButton href={`#${CAREERS_OPENINGS_ID}`} tone="light">
              {CAREERS_CULTURE.secondary}
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
