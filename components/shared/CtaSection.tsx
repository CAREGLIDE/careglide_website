import Photo from "@/components/shared/Photo";
import PillButton from "@/components/shared/PillButton";
import RevealText from "@/components/shared/RevealText";
import ScrubText from "@/components/shared/ScrubText";
import { CONTACT_PATH } from "@/config/website.config";
import { CTA } from "@/constants";
import { cn } from "@/lib/utils";

/** "See one care loop": the call to action that closes every page. */
export default function CtaSection({ className }: { className?: string }) {
  return (
    <section className={cn("mx-auto w-full max-w-1440 px-16 pb-16", className)}>
      <div className="flex flex-col gap-16 r-20 bg-mist p-16 lg:flex-row">
        <div className="flex flex-col gap-18 px-8 pt-12 lg:w-566 lg:shrink-0 lg:px-28 lg:pt-28">
          <RevealText as="h2" className="fs-32 leading-[1.02] tracking-[-0.05em] lg:fs-48">
            {CTA.heading}
          </RevealText>
          <ScrubText className="w-313 max-w-full fs-20 leading-[1.2] tracking-[-0.03em] lg:w-460 lg:fs-28">
            {CTA.body}
          </ScrubText>
          <div data-reveal className="flex gap-10 pt-16 lg:pt-24">
            <PillButton href={CONTACT_PATH}>{CTA.primary}</PillButton>
            <PillButton href={CONTACT_PATH} tone="light">
              {CTA.secondary}
            </PillButton>
          </div>
        </div>
        <Photo
          photo={CTA.photo}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="h-300 w-full r-14 lg:h-528 lg:flex-1"
        />
      </div>
    </section>
  );
}
