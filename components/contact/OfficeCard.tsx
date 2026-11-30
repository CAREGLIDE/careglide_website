import { APP_NAME, CONTACT, SOCIAL_LINKS } from "@/config/website.config";
import { CONTACT_OFFICE } from "@/constants/contact";
import type { ContactDetail } from "@/types";

const LINK =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size,color] duration-500 ease-out-expo hover:bg-[length:100%_1px] hover:text-brand";

/** Head-office card: address, email, phone and social links. Rows without a value are left out. */
export default function OfficeCard() {
  const { labels } = CONTACT_OFFICE;
  const socials = SOCIAL_LINKS.filter((link) => link.href);

  const details: ContactDetail[] = [
    { label: labels.address, value: CONTACT.address },
    { label: labels.email, value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    {
      label: labels.phone,
      value: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`,
    },
  ].filter((detail) => detail.value);

  const isEmpty = details.length === 0 && socials.length === 0;

  return (
    <div
      data-reveal
      className="flex flex-col items-start gap-14 r-20 bg-mist px-20 py-28 lg:w-465 lg:shrink-0 lg:px-28"
    >
      <p className="fs-15 leading-[1.1] text-slate">{CONTACT_OFFICE.eyebrow}</p>
      <h2 className="fs-30 leading-[1.1] tracking-[-0.045em] lg:fs-38">{APP_NAME}</h2>

      {isEmpty && <p className="max-w-300 fs-15 leading-[1.6]">{CONTACT_OFFICE.fallback}</p>}

      {details.map((detail) => (
        <div key={detail.label} className="fs-15 leading-[1.6]">
          <p>{detail.label}</p>
          <p className="whitespace-pre-line">
            {detail.href ? (
              <a href={detail.href} className={LINK}>
                {detail.value}
              </a>
            ) : (
              detail.value
            )}
          </p>
        </div>
      ))}

      {socials.length > 0 && (
        <div className="fs-15 leading-[1.6]">
          <p>{labels.follow}</p>
          <ul>
            {socials.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer" className={LINK}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
