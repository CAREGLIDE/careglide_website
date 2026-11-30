import SubscribeForm from "@/components/contact/SubscribeForm";
import { CONTACT_UPDATES } from "@/constants/contact";

/** Dark band inviting visitors to subscribe to product updates. */
export default function UpdatesCard() {
  return (
    <div
      data-reveal
      className="flex w-full flex-col items-start gap-24 r-20 bg-ink p-28 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="flex flex-col items-start gap-8 leading-[1.1]">
        <p className="fs-15 text-on-dark">{CONTACT_UPDATES.eyebrow}</p>
        <h2 className="fs-30 tracking-[-0.045em] text-white lg:whitespace-nowrap">
          {CONTACT_UPDATES.heading}
        </h2>
        <p className="fs-14 text-on-dark">{CONTACT_UPDATES.body}</p>
      </div>
      <SubscribeForm />
    </div>
  );
}
