import RevealText from "@/components/shared/RevealText";
import { LEGAL_PAGE } from "@/constants/legal";
import type { LegalDocument } from "@/types";

interface LegalArticleProps {
  document: LegalDocument;
}

const TOC_LINK =
  "group flex items-baseline gap-12 py-6 text-slate-strong transition-colors duration-300 hover:text-brand";

/** The full document: numbered sections beside a sticky contents list on desktop. */
export default function LegalArticle({ document }: LegalArticleProps) {
  return (
    <div className="grid gap-40 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-96">
      <aside className="hidden lg:block">
        <nav aria-label={LEGAL_PAGE.contents} className="sticky top-112">
          <p className="mb-10 fs-13 leading-[1.2] text-slate">{LEGAL_PAGE.contents}</p>
          <ol className="fs-15 leading-[1.3]">
            {document.sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={TOC_LINK}>
                  <span className="w-20 shrink-0 fs-12 text-slate tabular-nums transition-colors duration-300 group-hover:text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <article className="flex max-w-800 flex-col">
        <RevealText as="h2" className="mb-24 fs-28 leading-[1.08] tracking-[-0.045em] lg:fs-40">
          {document.title}
        </RevealText>

        {document.sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            data-reveal
            className="flex scroll-mt-96 flex-col gap-14 border-t border-sky-deep/60 pt-24 pb-36 lg:scroll-mt-120 lg:flex-row lg:gap-32 lg:pt-28 lg:pb-44"
          >
            <p className="fs-13 leading-[1.6] font-medium text-brand tabular-nums lg:w-40 lg:shrink-0 lg:fs-14">
              {String(index + 1).padStart(2, "0")}
            </p>
            <div className="flex flex-col gap-12">
              <h3 className="fs-22 leading-[1.15] tracking-[-0.035em] lg:fs-26">
                {section.heading}
              </h3>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="fs-16 leading-[1.65] text-slate-strong lg:fs-17">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
