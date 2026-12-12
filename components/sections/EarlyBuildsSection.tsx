import { DividerDot } from "@/components/divider-dot";
import { SectionHeading } from "@/components/SectionHeading";
import { EARLY_BUILDS } from "@/config/builds-data";
import { Link } from "lucide-react";

export function EarlyBuildsSection() {
  return (
    <div className="h-full w-full">
      <SectionHeading title="Early Builds" />

      <div className="flex flex-wrap items-center leading-[180%]">
        <h4>
          Where it started - pure frontends I built in my first and second year of college, before
          I knew what logic or a backend even was.
        </h4>
      </div>

      <div className="mt-2 flex flex-wrap items-center leading-[200%]">
        {EARLY_BUILDS.map((build, idx) => (
          <div key={build.id} className="flex items-center">
            {idx > 0 && <DividerDot />}
            <a
              href={build.url}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label={`🧱 ${build.title} [Early Build Click]`}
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
