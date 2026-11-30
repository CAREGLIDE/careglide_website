import { cn } from "@/lib/utils";
import type { DashboardMockData, MockRow } from "@/types";

export const STATUS_DOT: Record<NonNullable<MockRow["status"]>, string> = {
  ok: "bg-emerald-500",
  warn: "bg-amber-400",
  alert: "bg-rose-500",
};

/** A drawn preview of a web dashboard, shown inside a platform card. */
export default function DashboardMock({ data }: { data: DashboardMockData }) {
  return (
    <div className="absolute top-64 -right-48 left-36 h-360 overflow-hidden r-10 bg-white shadow-[0_24px_60px_rgba(4,12,32,0.45)]">
      <div className="flex h-22 items-center gap-5 bg-mist px-10">
        <span className="size-6 rounded-full bg-[#ff6159]" />
        <span className="size-6 rounded-full bg-[#ffbd2e]" />
        <span className="size-6 rounded-full bg-[#28c941]" />
      </div>
      <div className="flex h-full">
        <div className="flex w-96 shrink-0 flex-col gap-9 border-r border-[#e6eaf2] px-10 py-12">
          <p className="fs-8 leading-[1.2] font-medium text-ink">{data.workspace}</p>
          <ul className="flex flex-col gap-3">
            {data.nav.map((item, index) => (
              <li
                key={item}
                className={cn(
                  "r-4 px-6 py-4 fs-8 leading-none",
                  index === 0 ? "bg-sky font-medium text-brand" : "text-slate",
                )}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-10 px-14 py-12">
          <p className="fs-13 leading-none font-medium tracking-[-0.03em] text-ink">
            {data.heading}
          </p>
          <div className="flex gap-8">
            {data.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex w-84 shrink-0 flex-col gap-5 r-6 bg-mist px-8 py-8"
              >
                <span className="fs-7 leading-none text-slate">{stat.label}</span>
                <span className="fs-16 leading-none font-medium tracking-[-0.04em] text-ink">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
          <ul className="flex flex-col">
            {data.rows.map((row) => (
              <li
                key={row.label}
                className="flex items-center gap-6 border-b border-[#eef1f6] py-7 last:border-b-0"
              >
                <span
                  className={cn("size-5 shrink-0 rounded-full", STATUS_DOT[row.status ?? "ok"])}
                />
                <span className="w-150 shrink-0 truncate fs-8 leading-none text-ink">
                  {row.label}
                </span>
                <span className="fs-8 leading-none whitespace-nowrap text-slate">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
