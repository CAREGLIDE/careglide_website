import { STATUS_DOT } from "@/components/shared/DashboardMock";
import { cn } from "@/lib/utils";
import type { PhoneMockData } from "@/types";

/** A drawn preview of a mobile app screen, shown inside a platform card. */
export default function PhoneMock({ data }: { data: PhoneMockData }) {
  return (
    <div className="absolute top-58 left-1/2 h-400 w-200 -translate-x-1/2 r-30 bg-ink p-6 shadow-[0_24px_60px_rgba(4,12,32,0.45)]">
      <div className="flex h-full flex-col gap-10 overflow-hidden r-24 bg-white px-12 pt-10">
        <span className="mx-auto h-12 w-52 rounded-full bg-ink" />
        <div className="flex flex-col gap-4">
          <p className="fs-8 leading-none text-slate">{data.greeting}</p>
          <p className="fs-15 leading-none font-medium tracking-[-0.04em] text-ink">
            {data.heading}
          </p>
        </div>
        <div className="flex flex-col gap-5 r-10 bg-brand px-10 py-10 text-white">
          <span className="fs-7 leading-none opacity-80">{data.highlight.label}</span>
          <span className="fs-18 leading-none font-medium tracking-[-0.04em]">
            {data.highlight.value}
          </span>
          <span className="fs-7 leading-none opacity-80">{data.highlight.note}</span>
        </div>
        <ul className="flex flex-col gap-5">
          {data.rows.map((row) => (
            <li key={row.label} className="flex items-center gap-6 r-8 bg-mist px-8 py-8">
              <span
                className={cn("size-5 shrink-0 rounded-full", STATUS_DOT[row.status ?? "ok"])}
              />
              <span className="min-w-0 flex-1 truncate fs-8 leading-none text-ink">
                {row.label}
              </span>
              <span className="fs-7 leading-none whitespace-nowrap text-slate">{row.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
