import TeamCard from "@/components/about/TeamCard";
import SectionHead from "@/components/shared/SectionHead";
import { ABOUT_SECTION_IDS, ABOUT_TEAM, ABOUT_TEAM_HEAD } from "@/constants/about";

/** The groups behind CareGlide, on a light grey band. */
export default function TeamSection() {
  return (
    <section id={ABOUT_SECTION_IDS.team} className="bg-mist">
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-28 px-16 py-56 lg:px-60 lg:py-96">
        <SectionHead
          title={ABOUT_TEAM_HEAD.title}
          note={ABOUT_TEAM_HEAD.note}
          titleClassName="lg:leading-[1.04]"
          noteClassName="lg:w-420 lg:text-slate-strong lg:leading-normal"
        />
        <ul className="grid gap-14 lg:grid-cols-3">
          {ABOUT_TEAM.map((group, index) => (
            <TeamCard key={group.name} group={group} delay={index * 90} />
          ))}
        </ul>
      </div>
    </section>
  );
}
