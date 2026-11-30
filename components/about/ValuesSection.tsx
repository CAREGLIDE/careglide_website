import ValueCard from "@/components/about/ValueCard";
import SectionHead from "@/components/shared/SectionHead";
import { ABOUT_SECTION_IDS, ABOUT_VALUES, ABOUT_VALUES_HEAD } from "@/constants/about";

/** "The values we work by": four rules in a row on desktop, stacked on mobile. */
export default function ValuesSection() {
  return (
    <section
      id={ABOUT_SECTION_IDS.values}
      className="mx-auto flex w-full max-w-1440 flex-col gap-28 px-16 py-56 lg:px-60 lg:py-96"
    >
      <SectionHead
        title={ABOUT_VALUES_HEAD.title}
        note={ABOUT_VALUES_HEAD.note}
        titleClassName="lg:leading-[1.04]"
        noteClassName="lg:w-420 lg:text-slate-strong lg:leading-normal"
      />
      <ul className="grid gap-14 lg:grid-cols-4">
        {ABOUT_VALUES.map((value, index) => (
          <ValueCard key={value.title} value={value} index={index} />
        ))}
      </ul>
    </section>
  );
}
