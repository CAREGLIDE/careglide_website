import ContactLink from "@/components/shared/ContactLink";
import PillButton from "@/components/shared/PillButton";
import { CONTACT_PATH } from "@/config/website.config";
import { LEGAL_PAGE } from "@/constants/legal";
import { getContactLine } from "@/lib/contact-details";

/** Closing card under both documents: where to send a question. Lines up with the document column. */
export default function LegalQuestions() {
  return (
    <section className="mx-auto w-full max-w-1440 px-16 pb-112 lg:px-60 lg:pb-160">
      <div className="lg:ml-[calc(18rem+6rem)]">
        <div
          data-reveal
          className="flex max-w-800 flex-col items-start gap-20 r-20 bg-ink p-24 lg:flex-row lg:items-end lg:justify-between lg:p-32"
        >
          <div className="flex flex-col gap-8">
            <h2 className="fs-26 leading-[1.1] tracking-[-0.045em] text-white lg:fs-30">
              {LEGAL_PAGE.questions.heading}
            </h2>
            <p className="fs-15 leading-[1.5] text-on-dark">
              {LEGAL_PAGE.questions.body}{" "}
              <ContactLink
                line={getContactLine("email")}
                className="text-white underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:decoration-white"
              />
            </p>
          </div>
          <PillButton href={CONTACT_PATH} tone="light">
            {LEGAL_PAGE.questions.action}
          </PillButton>
        </div>
      </div>
    </section>
  );
}
