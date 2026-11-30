import Photo from "@/components/shared/Photo";
import RevealText from "@/components/shared/RevealText";
import ScrubText from "@/components/shared/ScrubText";
import { HOME_PORTRAITS, HOME_STATEMENT } from "@/constants/home";

/** The one-line statement, three portraits and the paragraph that explains it. */
export default function StatementSection() {
  return (
    <section className="mx-auto flex w-full max-w-1440 flex-col items-center gap-28 px-16 py-56 lg:gap-48 lg:px-60 lg:py-120">
      <RevealText
        as="h2"
        className="w-full text-center fs-46 leading-[0.96] font-medium tracking-[-0.06em] lg:fs-84"
      >
        {HOME_STATEMENT.heading}
      </RevealText>
      <div className="grid w-full grid-cols-3 gap-8 lg:w-1276 lg:gap-14">
        {HOME_PORTRAITS.map((photo, index) => (
          <Photo
            key={photo.src}
            photo={photo}
            sizes="(min-width: 1024px) 29vw, 33vw"
            delay={index * 120}
            className="aspect-[115/144] r-12 lg:aspect-[4/5] lg:r-16"
          />
        ))}
      </div>
      <ScrubText className="w-full text-center fs-17 leading-[1.35] tracking-[-0.02em] lg:w-914 lg:fs-34 lg:leading-[1.18] lg:tracking-[-0.035em]">
        {HOME_STATEMENT.body}
      </ScrubText>
    </section>
  );
}
