import Photo from "@/components/shared/Photo";
import ScrubText from "@/components/shared/ScrubText";
import { cn } from "@/lib/utils";
import type { PhotoType } from "@/types";

interface PhotoPanelProps {
  photo: PhotoType;
  eyebrow: string;
  body: string;
  className?: string;
}

/** Light blue panel: a photo beside (desktop) or above (mobile) a short statement. */
export default function PhotoPanel({ photo, eyebrow, body, className }: PhotoPanelProps) {
  return (
    <section className={cn("mx-auto w-full max-w-1440 px-16", className)}>
      <div className="flex flex-col overflow-hidden r-20 bg-sky lg:flex-row lg:items-center">
        <Photo
          photo={photo}
          sizes="(min-width: 1024px) 41vw, 100vw"
          className="h-380 w-full shrink-0 lg:h-640 lg:w-586"
        />
        <div className="flex flex-col gap-20 px-20 pt-28 pb-36 lg:flex-1 lg:px-64 lg:py-0">
          <p data-reveal className="fs-15 leading-[1.1] text-slate">
            {eyebrow}
          </p>
          <ScrubText
            from="#9db6ea"
            className="fs-22 leading-[1.18] tracking-[-0.035em] lg:w-660 lg:fs-34"
          >
            {body}
          </ScrubText>
        </div>
      </div>
    </section>
  );
}
