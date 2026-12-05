import LegalIcon from "@/components/legal/LegalIcon";
import RevealText from "@/components/shared/RevealText";
import { LEGAL_PAGE } from "@/constants/legal";
import { formatLegalDate } from "@/lib/legal";
import { revealDelay } from "@/lib/motion";
import type { LegalDocument } from "@/types";

interface LegalSummaryProps {
  document: LegalDocument;
}

/** The plain-words summary: a heading, the last-updated date and four short cards. */
export default function LegalSummary({ document }: LegalSummaryProps) {
  return (
    <section className="flex flex-col gap-28 lg:gap-40">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <RevealText as="h2" className="fs-32 leading-[1.04] tracking-[-0.05em] lg:fs-56">
          {document.summaryTitle}
        </RevealText>
        <p data-reveal className="fs-14 leading-[1.4] text-slate lg:fs-15">
          {LEGAL_PAGE.updatedPrefix}{" "}
          <time dateTime={document.updatedAt} className="text-ink">
            {formatLegalDate(document.updatedAt)}
          </time>
        </p>
      </div>
      <ul className="grid gap-14 sm:grid-cols-2 lg:grid-cols-4">
        {document.points.map((point, index) => (
          <li
            key={point.title}
            data-reveal
            style={revealDelay(index * 80)}
            className="group flex min-h-168 flex-col items-start gap-10 r-20 bg-mist p-20 transition-colors duration-500 hover:bg-sky lg:min-h-236 lg:p-24"
          >
            <span className="flex size-44 items-center justify-center rounded-full bg-white text-brand transition-transform duration-500 ease-out-expo group-hover:-translate-y-2 group-hover:scale-105">
              <LegalIcon name={point.icon} className="size-20" />
            </span>
            <div aria-hidden className="flex-1" />
            <h3 className="fs-20 leading-[1.15] tracking-[-0.035em] lg:fs-22">{point.title}</h3>
            <p className="fs-14 leading-[1.45] text-slate-strong">{point.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
