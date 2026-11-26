import { site } from "@/content/site";
import { AmenityIcon } from "../icons/AmenityIcon";
import { SectionHeader } from "../ui/SectionHeader";
import { EnquireButton } from "../ui/EnquireButton";

export function Amenities() {
  return (
    <section id="amenities" aria-labelledby="amenities-title" className="section-y bg-surface-2">
      <div className="container-x grid-12 gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-16">
            <SectionHeader
              id="amenities-title"
              eyebrow="Amenities"
              title="Everything handled. You just work."
              lead="The boring things, done properly — so the only thing you think about at your desk is the work."
            />
            <div className="mt-5" data-reveal>
              <EnquireButton />
            </div>
          </div>
        </div>
        <ul data-draw className="col-span-4 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 md:col-span-12 lg:col-span-7 lg:col-start-6">
          {site.amenities.map((a, i) => (
            <li key={a.label} className="flex flex-col gap-2" style={{ ["--delay" as string]: `${i * 50}ms` }}>
              <AmenityIcon name={a.icon} className="text-ink" />
              <span className="text-base text-ink">{a.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
