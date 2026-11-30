import ContactForm from "@/components/contact/ContactForm";
import RevealText from "@/components/shared/RevealText";
import { CONTACT_FORM, CONTACT_FORM_ID } from "@/constants/contact";
import { revealDelay } from "@/lib/motion";

/** The card that holds the message form. The hero button scrolls here. */
export default function MessageCard() {
  return (
    <div
      id={CONTACT_FORM_ID}
      data-reveal
      style={revealDelay(120)}
      className="flex scroll-mt-16 flex-col items-start gap-14 r-20 bg-mist px-20 py-28 lg:min-w-0 lg:flex-1 lg:px-28"
    >
      <p className="fs-15 leading-[1.1] text-slate">{CONTACT_FORM.eyebrow}</p>
      <RevealText as="h2" className="fs-30 leading-[1.1] tracking-[-0.045em] lg:fs-38">
        {CONTACT_FORM.heading}
      </RevealText>
      <ContactForm />
    </div>
  );
}
