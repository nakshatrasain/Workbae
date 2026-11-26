"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { headline, proofLine, site } from "@/content/site";
import { goToEnquiry, scrollToId } from "@/lib/store";
import { Button } from "../ui/Button";
import BuildingStage from "../three/BuildingStage";
import { createSceneState } from "../three/sceneState";
import { FloorsCarousel } from "./FloorsCarousel";
import { FloorCopy } from "./FloorCopy";
import type { Tier } from "@/lib/device";

const POSTER = {
  desktop: "/poster/hero-desktop.webp",
  mobile: "/poster/hero-mobile.webp",
  alt: site.hero.posterAlt,
};
const FLOOR_POSTERS = site.floors.map((_, i) => `/poster/floor-${i}.webp`);
const SHIFT = 0.2; // building sits right of centre on desktop, text owns the left

export function HeroFloors() {
  const state = useMemo(() => createSceneState({ shiftX: 0 }), []);
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [tier, setTier] = useState<Tier>("none");
  const [hinted, setHinted] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      state.shiftX = SHIFT;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const u = self.progress * 3; // 0..3 viewport-heights of travel
          state.explode = gsap.utils.clamp(0, 1, (u - 0.15) / 0.7);
          state.explode = state.explode * state.explode * (3 - 2 * state.explode); // smoothstep
          state.focus = gsap.utils.clamp(0, 2, u - 1);
          setActive(Math.round(state.focus));
        },
      });
      // hero copy drifts up and out as the building begins to open
      gsap.to("[data-hero-copy]", {
        opacity: 0,
        y: -48,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "+=60%", scrub: true },
      });
      // floor panels slide in from the left edge
      gsap.utils.toArray<HTMLElement>("[data-floor-panel]").forEach((p) => {
        gsap.fromTo(
          p,
          { opacity: 0, x: -32 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power4.out",
            scrollTrigger: { trigger: p, start: "top 60%", end: "bottom 40%", toggleActions: "play reverse play reverse" },
          },
        );
      });
      return () => {
        st.kill();
        state.shiftX = 0;
        state.explode = 0;
        state.focus = 0;
      };
    });
    return () => mm.revert();
  }, [state]);

  // hide the drag hint after the first interaction
  useEffect(() => {
    const done = () => setHinted(true);
    window.addEventListener("pointerdown", done, { once: true });
    return () => window.removeEventListener("pointerdown", done);
  }, []);

  return (
    <section ref={root} id="top" aria-label="Workbae" className="theme-dark relative flex flex-col lg:block"
      style={{ background: "var(--hero-light)" }}>
      {/* ─── 3D stage: in-flow under the copy on mobile, pinned full-bleed on desktop ─── */}
      <div className="relative order-2 h-[56svh] min-h-[360px] overflow-hidden lg:sticky lg:top-0 lg:order-none lg:h-[100svh]">
        <div aria-hidden className="absolute inset-0 hidden lg:block" style={{ background: "var(--hero-light)" }} />
        <BuildingStage
          state={state}
          poster={POSTER}
          floorPosters={FLOOR_POSTERS}
          activeFloor={active}
          parallax
          className="absolute inset-0"
          onTier={setTier}
        />
        {tier !== "none" && (
          <p
            aria-hidden
            className={`pointer-events-none absolute bottom-3 right-pad-x flex items-center gap-1 text-xs text-ink-muted transition-opacity duration-slow lg:bottom-4 ${
              hinted ? "opacity-0" : "opacity-100"
            }`}
          >
            <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden>
              <path d="M1 6h18M4 3 1 6l3 3M16 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Drag to turn the building
          </p>
        )}
      </div>

      {/* ─── Hero copy ─── */}
      <div className="relative z-over order-1 lg:-mt-[100svh]">
        <div className="container-x grid-12 pb-4 pt-10 lg:h-[100svh] lg:content-center lg:pb-0 lg:pt-10">
          <div data-hero-copy className="col-span-4 md:col-span-9 lg:col-span-6">
            <p className="eyebrow mb-3 flex items-center gap-2">
              <span aria-hidden className="rule-30 !w-3 opacity-70" />
              Coworking · Malviya Nagar, Jaipur
            </p>
            <h1 className="text-display text-ink">{headline}</h1>
            <p className="mt-3 max-w-[34ch] text-md text-ink-2 lg:mt-4">{site.hero.subhead}</p>
            <div id="hero-cta" className="mt-4 flex flex-wrap items-center gap-2 lg:mt-5">
              <Button size="lg" arrow onClick={() => goToEnquiry()} className="max-sm:min-h-tap max-sm:px-3 max-sm:text-sm">
                {site.hero.primaryCta}
              </Button>
              <Button size="lg" variant="secondary" onClick={() => scrollToId("spaces")} className="max-sm:min-h-tap max-sm:px-3 max-sm:text-sm">
                {site.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-2">{proofLine}</p>
          </div>
        </div>
      </div>

      {/* ─── Floors ─── */}
      <div id="spaces" className="relative z-over order-3">
        {/* desktop: one panel per viewport while the building is pinned & exploded */}
        <div className="hidden lg:block">
          <FloorRail active={active} />
          {site.floors.map((f, i) => (
            <div key={f.level} className="container-x grid-12 h-[100svh] content-center" aria-current={active === i}>
              <article data-floor-panel className="col-span-5 xl:col-span-4">
                <FloorCopy floor={f} />
              </article>
            </div>
          ))}
        </div>
        {/* mobile: stepped carousel, same 3D with fewer instances */}
        <div className="lg:hidden">
          <FloorsCarousel />
        </div>
      </div>
      <div id="hero-end" aria-hidden className="order-last" />
    </section>
  );
}

/** Thin floor index pinned at the left edge while the floors scroll. */
function FloorRail({ active }: { active: number }) {
  return (
    <div className="pointer-events-none sticky top-0 z-over -mb-[100svh] flex h-[100svh] items-center">
      <ol className="container-x flex flex-col gap-2" aria-hidden>
        {site.floors.map((f, i) => (
          <li
            key={f.level}
            className={`-ml-4 flex items-center gap-1 text-xs font-semibold tabular-nums transition-colors duration-base xl:-ml-5 ${
              active === i ? "text-accent-text" : "text-ink-muted"
            }`}
          >
            <span className={`h-px transition-all duration-base ${active === i ? "w-3 bg-accent-text" : "w-1 bg-ink-muted"}`} />
            {String(f.level).padStart(2, "0")}
          </li>
        ))}
      </ol>
    </div>
  );
}

