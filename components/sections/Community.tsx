import { site } from "@/content/site";
import { Photo } from "../ui/Photo";
import { SectionHeader } from "../ui/SectionHeader";
import { EnquireButton } from "../ui/EnquireButton";
import { ButtonLink } from "../ui/Button";

// TODO confirm: community copy and events live in content/site.ts → community
export function Community() {
  const c = site.community;
  return (
    <section aria-labelledby="community-title" className="section-y">
      <div className="container-x grid-12 gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-5">
          <SectionHeader id="community-title" eyebrow={c.eyebrow} title={c.title} lead={c.body} />
          <ol className="mt-5">
            {c.events.map((e) => (
              <li key={e.title} data-reveal className="grid grid-cols-[96px_1fr] gap-2 border-t border-line py-3 last:border-b">
                <span className="pt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-2">{e.kind}</span>
                <span>
                  <span className="block font-display text-lg text-ink">{e.title}</span>
                  <span className="mt-0.5 block text-sm text-ink-2">{e.note}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap gap-2" data-reveal>
            <EnquireButton interest="event" label="Host an event here" />
            <ButtonLink variant="secondary" size="lg" href={`https://instagram.com/${site.contact.instagram}`} target="_blank" rel="noopener noreferrer">
              See events on Instagram
            </ButtonLink>
          </div>
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:col-start-7">
          <div data-reveal>
            <Photo photo={c.photos[0]} sizes="(min-width:1024px) 600px, 100vw" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3" data-reveal>
            <Photo photo={c.photos[1]} sizes="(min-width:1024px) 290px, 50vw" />
            <p className="self-end text-sm text-ink-2">
              Running a workshop, meetup or talk in Jaipur? Tell us what you have in mind.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
