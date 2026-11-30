import OpeningCard from "@/components/careers/OpeningCard";
import PillButton from "@/components/shared/PillButton";
import RevealText from "@/components/shared/RevealText";
import { CONTACT_PATH } from "@/config/website.config";
import { CAREERS_OPENINGS, CAREERS_OPENINGS_ID, CAREERS_ROLES } from "@/constants/careers";

/** Current openings, followed by the "send your CV" bar. */
export default function OpeningsSection() {
  return (
    <section id={CAREERS_OPENINGS_ID} className="scroll-mt-0 bg-mist">
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-28 px-16 py-56 lg:px-60 lg:py-96">
        <RevealText as="h2" className="fs-30 leading-[1.04] tracking-[-0.05em] lg:w-560 lg:fs-48">
          {CAREERS_ROLES.heading}
        </RevealText>
        <ul className="flex flex-col gap-14">
          {CAREERS_OPENINGS.map((opening, index) => (
            <OpeningCard key={opening.title} opening={opening} delay={index * 80} />
          ))}
        </ul>
        <div
          data-reveal
          className="flex flex-col items-start gap-16 r-14 bg-ink p-24 lg:flex-row lg:items-center lg:justify-between"
        >
          <p className="w-313 max-w-full fs-24 leading-[1.1] tracking-[-0.04em] text-white lg:w-600">
            {CAREERS_ROLES.joinPrompt}
          </p>
          <PillButton href={CONTACT_PATH} tone="light">
            {CAREERS_ROLES.joinAction}
          </PillButton>
        </div>
      </div>
    </section>
  );
}
