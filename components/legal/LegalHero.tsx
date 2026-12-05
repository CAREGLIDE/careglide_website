import ContactLink from "@/components/shared/ContactLink";
import Tag from "@/components/shared/Tag";
import { LEGAL_HERO } from "@/constants/legal";
import { getContactLine } from "@/lib/contact-details";
import { enterDelay } from "@/lib/motion";

const LINK =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size,color] duration-500 ease-out-expo hover:bg-[length:100%_1px] hover:text-white";

/** Dark header shared by both legal documents: badge, title, intro and where to ask questions. */
export default function LegalHero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Soft brand glow, in the spirit of the hero video's light. */}
      <div
        aria-hidden
        className="absolute -top-240 -right-160 size-640 rounded-full bg-[radial-gradient(closest-side,rgba(47,128,255,0.38),rgba(47,128,255,0))] lg:-top-320 lg:right-80 lg:size-960"
      />
      <div className="relative mx-auto flex w-full max-w-1440 flex-col gap-28 px-16 pt-140 pb-48 lg:flex-row lg:items-end lg:justify-between lg:px-60 lg:pt-220 lg:pb-72">
        <div className="flex flex-col items-start gap-16">
          <Tag tone="brand" className="animate-fade-up">
            {LEGAL_HERO.badge}
          </Tag>
          <h1
            style={enterDelay(120)}
            className="animate-fade-up fs-56 leading-[0.95] tracking-[-0.055em] text-white lg:fs-112"
          >
            {LEGAL_HERO.headline}
          </h1>
          <p
            style={enterDelay(240)}
            className="max-w-560 animate-fade-up fs-16 leading-[1.5] text-on-dark lg:fs-18"
          >
            {LEGAL_HERO.body}
          </p>
        </div>
        <div
          style={enterDelay(360)}
          className="animate-fade-up fs-15 leading-[1.6] text-on-dark lg:text-right"
        >
          <p className="text-on-dark-muted">{LEGAL_HERO.questionsLabel}</p>
          <p>
            <ContactLink line={getContactLine("email")} className={LINK} />
          </p>
          <p>
            <ContactLink line={getContactLine("phone")} className={LINK} />
          </p>
        </div>
      </div>
    </section>
  );
}
