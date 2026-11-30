import Photo from "@/components/shared/Photo";
import PillButton from "@/components/shared/PillButton";
import { ABOUT_PATH, PLATFORM_PATH } from "@/config/website.config";
import { HOME_HERO } from "@/constants/home";
import { PHOTOS } from "@/constants/photos";
import { enterDelay } from "@/lib/motion";

/** Home hero: full-bleed photo, the giant wordmark, the headline and two buttons. */
export default function HeroSection() {
  const [first, second, third] = HOME_HERO.headline;

  return (
    <section className="relative h-760 overflow-hidden bg-navy-deep lg:h-860">
      <Photo
        photo={PHOTOS.heroHome}
        sizes="100vw"
        priority
        reveal={false}
        className="absolute inset-0 animate-settle-in"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(4,90,239,0.2)_86.57%,rgba(255,255,255,0.2))]" />

      <div className="absolute inset-0 mx-auto max-w-1440">
        <p
          aria-hidden
          className="absolute inset-x-0 top-30 flex justify-center overflow-hidden pb-[0.24em] fs-84 leading-[0.82] font-medium tracking-[-0.07em] whitespace-nowrap text-white lg:top-32 lg:fs-308"
        >
          {HOME_HERO.wordmark.split("").map((letter, index) => (
            <span
              key={index}
              style={enterDelay(120 + index * 55)}
              className="inline-block animate-rise-in"
            >
              {letter}
            </span>
          ))}
        </p>

        <div className="absolute inset-x-16 bottom-23 flex flex-col items-start gap-20 lg:inset-x-23 lg:bottom-64 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="-mb-[0.12em] fs-52 leading-[0.95] tracking-[-0.06em] text-white lg:fs-96">
            <span className="sr-only">CareGlide: </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <span style={enterDelay(700)} className="block animate-rise-in">
                {first} <br className="lg:hidden" />
                {second}
              </span>
            </span>
            <span className="-mt-[0.12em] block overflow-hidden pb-[0.12em]">
              <span style={enterDelay(800)} className="block animate-rise-in">
                {third}
              </span>
            </span>
          </h1>
          <div style={enterDelay(1050)} className="flex animate-fade-up gap-10">
            <PillButton href={PLATFORM_PATH}>See the platform</PillButton>
            <PillButton href={ABOUT_PATH} tone="light">
              About
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
