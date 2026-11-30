import {
  APP_NAME,
  CONTACT,
  HOME_PATH,
  LEGAL_PATH,
  NAV_ITEMS,
  SOCIAL_LINKS,
} from "@/config/website.config";
import Link from "next/link";

const LINK =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size,color] duration-500 ease-out-expo hover:bg-[length:100%_1px] hover:text-white";

/** Site footer: office, navigation, social links, contact details and the wordmark. */
export default function Footer() {
  const socials = SOCIAL_LINKS.filter((link) => link.href);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink">
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-56 px-16 pt-56 pb-36 lg:gap-120 lg:px-60">
        <div className="flex flex-col gap-28 fs-15 leading-[1.6] text-on-dark lg:flex-row lg:gap-160">
          {CONTACT.address && (
            <address data-reveal className="not-italic">
              <p>Head office</p>
              <p className="whitespace-pre-line">{CONTACT.address}</p>
            </address>
          )}
          <nav data-reveal aria-label="Site">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {socials.length > 0 && (
            <ul data-reveal>
              {socials.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className={LINK}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-20 lg:flex-row lg:items-center lg:justify-between">
          <div className="fs-13 leading-[1.6] text-on-dark-muted empty:hidden lg:empty:block">
            {CONTACT.phone && (
              <p>
                <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`} className={LINK}>
                  {CONTACT.phone}
                </a>
              </p>
            )}
            {CONTACT.email && (
              <p>
                <a href={`mailto:${CONTACT.email}`} className={LINK}>
                  {CONTACT.email}
                </a>
              </p>
            )}
          </div>
          <Link
            href={HOME_PATH}
            className="self-start fs-34 leading-none font-medium tracking-[-0.05em] text-on-dark transition-colors duration-500 hover:text-white lg:self-auto lg:fs-44"
          >
            {APP_NAME}
          </Link>
          <div className="fs-13 leading-[1.6] text-on-dark-muted lg:text-right">
            <p>
              {LEGAL_PATH ? (
                <Link href={LEGAL_PATH} className={LINK}>
                  Terms and privacy
                </Link>
              ) : (
                "Terms and privacy"
              )}
            </p>
            <p>
              © {year} {APP_NAME}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
