import RevealText from "@/components/shared/RevealText";
import Tag from "@/components/shared/Tag";
import { PLATFORM_PATH } from "@/config/website.config";
import { HOME_FEATURED } from "@/constants/home";
import { revealDelay } from "@/lib/motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** Featured service: DEEOICP letters, with a sample letter on desktop. */
export default function FeaturedSection() {
  const [service, program] = HOME_FEATURED.tags;
  const { letter } = HOME_FEATURED;

  return (
    <section className="mx-auto w-full max-w-1440 px-16 py-56 lg:px-60 lg:py-96">
      <div className="flex flex-col gap-16 r-22 bg-mist p-20 lg:flex-row lg:items-end lg:gap-40 lg:r-28 lg:p-40">
        <div className="flex flex-col items-start gap-16 lg:w-500 lg:shrink-0">
          <div data-reveal className="flex gap-6">
            <Tag tone="dark">{service}</Tag>
            <Tag tone="white" className="hidden lg:inline-flex">
              {program}
            </Tag>
          </div>
          <RevealText className="fs-16 leading-normal text-slate-strong lg:w-480 lg:fs-17">
            {HOME_FEATURED.body}
          </RevealText>
          <Link
            href={PLATFORM_PATH}
            data-reveal
            className="group flex items-baseline gap-[0.12em] fs-30 leading-[1.1] tracking-[-0.045em] whitespace-nowrap lg:fs-48 lg:leading-[1.05]"
          >
            {HOME_FEATURED.title}
            <ArrowRight
              aria-hidden
              strokeWidth={1.6}
              className="size-[0.95em] self-center transition-transform duration-500 ease-out-expo group-hover:translate-x-[0.25em]"
            />
          </Link>
        </div>

        <div
          data-reveal
          style={revealDelay(150)}
          className="hidden flex-col items-start gap-14 r-18 bg-white p-28 lg:flex lg:flex-1"
        >
          <p className="fs-15 leading-[1.1] font-medium">{letter.title}</p>
          <p className="fs-15 leading-[1.65] text-slate-strong">{letter.body}</p>
          <p className="fs-19 leading-[1.1] font-medium tracking-[-0.02em]">{letter.signature}</p>
        </div>
      </div>
    </section>
  );
}
