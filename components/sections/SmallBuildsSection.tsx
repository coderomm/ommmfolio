import { DividerDot } from "@/components/divider-dot";
import { SectionHeading } from "@/components/SectionHeading";
import { SMALL_BUILDS } from "@/config/builds-data";
import { Link } from "lucide-react";

export function SmallBuildsSection() {
  return (
    <div className="h-full w-full">
      <SectionHeading title="Small Builds" />

      <div className="flex flex-wrap items-center leading-[180%]">
        <h4>
          The level up from Early Builds - actual working apps I shipped while learning logic,
          state, and backends hands-on.
        </h4>
      </div>

      <div className="mt-2 flex flex-wrap items-center leading-[200%]">
        {SMALL_BUILDS.map((build, idx) => (
          <div key={build.id} className="flex items-center">
            {idx > 0 && <DividerDot />}
            <a
              href={build.url}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label={`🔧 ${build.title} [Small Build Click]`}
            >
              <div className="group mx-2 flex items-center border-b-2 border-dashed border-[#e9ecef] text-black transition duration-300 hover:border-zinc-600 hover:text-[#333]">
                <h3 className="whitespace-nowrap font-semibold italic">{build.title}</h3>
                <div className="ml-2 flex h-[22px] w-[22px] items-center justify-center rounded-md bg-blue-500 text-white drop-shadow-xl">
                  <Link className="h-3.5 w-3.5" strokeWidth={2.25} />
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
