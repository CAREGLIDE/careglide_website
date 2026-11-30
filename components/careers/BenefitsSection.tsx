import BenefitCard from "@/components/careers/BenefitCard";
import SectionHead from "@/components/shared/SectionHead";
import { CAREERS_BENEFITS, CAREERS_SUPPORT } from "@/constants/careers";

/** "Support that carries into the workday": the heading and three benefit cards. */
export default function BenefitsSection() {
  return (
    <section className="mx-auto flex w-full max-w-1440 flex-col gap-28 px-16 pt-56 pb-112 lg:px-60 lg:pt-0 lg:pb-96">
      <SectionHead
        title={CAREERS_SUPPORT.heading}
        note={CAREERS_SUPPORT.note}
        titleClassName="lg:w-700 lg:leading-[1.04]"
        noteClassName="lg:w-420 lg:text-slate-strong lg:leading-normal"
      />
      <div className="grid gap-14 lg:grid-cols-3">
        {CAREERS_BENEFITS.map((benefit, index) => (
          <BenefitCard key={benefit.title} benefit={benefit} index={index} />
        ))}
      </div>
    </section>
  );
}
