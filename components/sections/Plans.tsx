"use client";

import { site, type InterestId } from "@/content/site";
import { goToEnquiry } from "@/lib/store";
import { Button } from "../ui/Button";
import { Photo } from "../ui/Photo";
import { SectionHeader } from "../ui/SectionHeader";
import { TiltCard } from "../ui/TiltCard";

const [anchor, cabin, ...small] = site.plans;

export function Plans() {
  return (
    <section aria-labelledby="plans-title" className="section-y">
      <div className="container-x">
        <SectionHeader
          id="plans-title"
          eyebrow="Plans"
          title={<>Pick a desk. Or a whole floor.</>}
          lead="Every plan includes the full building: Wi-Fi, power backup, AC, tea and coffee, parking and meeting rooms."
        />

        <div className="grid-12 mt-8 gap-y-3 md:mt-10">
          {/* Anchor: Dedicated Desk — biggest, white, the only filled CTA in the section */}
          <TiltCard className="col-span-4 md:col-span-6 lg:col-span-5 lg:row-span-2">
            <article data-reveal className="flex h-full flex-col overflow-hidden rounded-lg bg-surface-1 shadow-2">
              <Photo photo={anchor.photo!} sizes="(min-width:1024px) 480px, (min-width:768px) 50vw, 100vw" rounded="rounded-none" className="!aspect-video" />
              <div className="flex flex-1 flex-col p-3 md:p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl text-ink">{anchor.name}</h3>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-text">Start here</span>
                </div>
                <p className="mt-2 flex items-baseline gap-1">
                  <span className="font-display text-4xl leading-none text-ink">{anchor.price}</span>
                  <span className="text-sm text-ink-2">{anchor.unit}</span>
                </p>
                <p className="mt-2 text-base text-ink-2">{anchor.blurb}</p>
                <Includes items={anchor.includes} />
                <Button className="mt-4 w-full md:w-auto md:self-start" size="lg" arrow onClick={() => goToEnquiry(anchor.id)}>
                  {anchor.cta}
                </Button>
              </div>
            </article>
          </TiltCard>

          {/* Private Cabin — wide, photo beside copy */}
          <TiltCard className="col-span-4 md:col-span-6 lg:col-span-7">
            <article data-reveal className="flex h-full flex-col overflow-hidden rounded-lg bg-surface-2 lg:flex-row">
              <Photo photo={cabin.photo!} sizes="(min-width:1024px) 300px, 40vw" rounded="rounded-none" className="!aspect-video lg:!aspect-[4/5] lg:w-2/5 lg:shrink-0" />
              <div className="flex flex-1 flex-col p-3 md:p-4">
                <PlanHead name={cabin.name} unit={cabin.unit} price={cabin.price} />
                <p className="mt-2 text-base text-ink-2">{cabin.blurb}</p>
                <Includes items={cabin.includes} />
                <PlanCta id={cabin.id} label={cabin.cta} />
              </div>
            </article>
          </TiltCard>

          {/* Team Floor / Meeting Room / Day Pass — compact */}
          <div className="col-span-4 grid gap-3 sm:grid-cols-3 md:col-span-12 lg:col-span-7">
            {small.map((p) => (
              <TiltCard key={p.id}>
                <article data-reveal className="flex h-full flex-col rounded-lg bg-surface-2 p-3">
                  <PlanHead name={p.name} unit={p.unit} price={p.price} compact />
                  <p className="mt-1 flex-1 text-sm text-ink-2">{p.blurb}</p>
                  <PlanCta id={p.id} label={p.cta} />
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanHead({ name, unit, price, compact }: { name: string; unit: string; price: string; compact?: boolean }) {
  return (
    <div>
      <h3 className={`${compact ? "text-lg" : "text-xl"} text-ink`}>{name}</h3>
      <p className="mt-1 text-sm text-ink-2">
        <span className="font-semibold text-ink">{price}</span> · {unit}
      </p>
    </div>
  );
}

function Includes({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 space-y-1 text-sm text-ink-2">
      {items.map((i) => (
        <li key={i} className="flex gap-1">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="mt-0.5 shrink-0 text-accent-text">
            <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {i}
        </li>
      ))}
    </ul>
  );
}

function PlanCta({ id, label }: { id: InterestId; label: string }) {
  return (
    <Button variant="secondary" className="mt-3 w-full sm:w-auto sm:self-start" arrow onClick={() => goToEnquiry(id)}>
      {label}
    </Button>
  );
}
