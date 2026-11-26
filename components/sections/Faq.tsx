"use client";

import { useId, useState } from "react";
import { site } from "@/content/site";
import { SectionHeader } from "../ui/SectionHeader";
import { EnquireButton } from "../ui/EnquireButton";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section aria-labelledby="faq-title" className="section-y">
      <div className="container-x grid-12 gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-4">
          <SectionHeader id="faq-title" eyebrow="FAQ" title="Good questions." />
          <div className="mt-5" data-reveal>
            <EnquireButton />
          </div>
        </div>
        <ul className="col-span-4 md:col-span-12 lg:col-span-7 lg:col-start-6">
          {site.faq.filter((f) => !f.a.startsWith("TODO")).map((f, i) => {
            const isOpen = open === i;
            const bid = `${base}-b${i}`;
            const pid = `${base}-p${i}`;
            return (
              <li key={f.q} className="border-t border-line last:border-b">
                <h3 className="font-sans">
                  <button
                    id={bid}
                    aria-expanded={isOpen}
                    aria-controls={pid}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-3 py-2 text-left text-md font-medium text-ink"
                  >
                    {f.q}
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className={`shrink-0 transition-transform duration-base ease ${isOpen ? "rotate-45" : ""}`}>
                      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={pid}
                  role="region"
                  aria-labelledby={bid}
                  className={`grid transition-[grid-template-rows] duration-base ease ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-measure pb-3 text-base text-ink-2">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
