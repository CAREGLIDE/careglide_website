import Tag from "@/components/shared/Tag";
import { ABOUT_INTRO, ABOUT_TABS } from "@/constants/about";
import { enterDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** About intro: the page badge, the one-idea headline and links to the sections below. */
export default function IntroSection() {
  return (
    <section className="mx-auto flex w-full max-w-1440 flex-col items-center gap-24 px-16 pt-120 pb-64 lg:px-60 lg:pt-200 lg:pb-110">
      <Tag tone="brand" className="animate-fade-up">
        {ABOUT_INTRO.badge}
      </Tag>
      <h1
        style={enterDelay(120)}
        className="w-full animate-fade-up text-center fs-28 leading-[1.08] tracking-[-0.045em] lg:w-920 lg:fs-50"
      >
        {ABOUT_INTRO.headline}
      </h1>
      <nav
        aria-label="On this page"
        style={enterDelay(260)}
        className="flex animate-fade-up gap-4 rounded-full bg-mist p-4"
      >
        {ABOUT_TABS.map((tab, index) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className={cn(
              "rounded-full px-22 py-14 fs-14 leading-none font-medium whitespace-nowrap transition-colors duration-300 hover:bg-white",
              index === 0 && "bg-white",
            )}
          >
            {tab.label}
          </a>
        ))}
      </nav>
    </section>
  );
}
