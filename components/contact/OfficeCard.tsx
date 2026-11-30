import ContactLink from "@/components/shared/ContactLink";
import { APP_NAME, SOCIAL_LINKS } from "@/config/website.config";
import { CONTACT_OFFICE } from "@/constants/contact";
import { getContactLine } from "@/lib/contact-details";
import type { ContactDetail } from "@/types";

const LINK =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size,color] duration-500 ease-out-expo hover:bg-[length:100%_1px] hover:text-brand";

/** Head-office card: address, email, phone and social links. */
export default function OfficeCard() {
  const { labels } = CONTACT_OFFICE;

  const details: ContactDetail[] = [
    { label: labels.address, line: getContactLine("address") },
    { label: labels.email, line: getContactLine("email") },
    { label: labels.phone, line: getContactLine("phone") },
  ];

  return (
    <div
      data-reveal
      className="flex flex-col items-start gap-14 r-20 bg-mist px-20 py-28 lg:w-465 lg:shrink-0 lg:px-28"
    >
      <p className="fs-15 leading-[1.1] text-slate">{CONTACT_OFFICE.eyebrow}</p>
      <h2 className="fs-30 leading-[1.1] tracking-[-0.045em] lg:fs-38">{APP_NAME}</h2>

      {details.map((detail) => (
        <div key={detail.label} className="fs-15 leading-[1.6]">
          <p>{detail.label}</p>
          <p className="whitespace-pre-line">
            <ContactLink line={detail.line} className={LINK} />
          </p>
        </div>
      ))}

      <div className="fs-15 leading-[1.6]">
        <p>{labels.follow}</p>
        <ul>
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label}>
              <ContactLink
                line={{ value: link.label, href: link.href || undefined }}
                className={LINK}
                external
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
