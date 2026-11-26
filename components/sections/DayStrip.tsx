"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { site } from "@/content/site";
import { Photo } from "../ui/Photo";

/**
 * Light over the day, as background stops (progress → colour).
 * Morning is a cool, neutral paper (not blue); evening is a warm dusk.
 */
const STOPS: [number, [number, number, number]][] = [
  [0, [228, 230, 225]],
  [0.35, [241, 231, 216]],
  [0.62, [233, 205, 168]],
  [0.69, [92, 60, 40]],
  [1, [34, 24, 16]],
];
const DARK_AT = 0.655;

function colorAt(p: number) {
  for (let i = 1; i < STOPS.length; i++) {
    const [p1, c1] = STOPS[i];
    const [p0, c0] = STOPS[i - 1];
    if (p <= p1) {
      const t = (p - p0) / (p1 - p0);
      return `rgb(${c0.map((v, k) => Math.round(v + (c1[k] - v) * t)).join(",")})`;
    }
  }
  return `rgb(${STOPS[STOPS.length - 1][1].join(",")})`;
}

export function DayStrip() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const sun = useRef<HTMLSpanElement>(null);
  const [dark, setDark] = useState(false);
  const [pinned, setPinned] = useState(false);

  const [travel, setTravel] = useState(0); // vertical scroll distance while the strip is held

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // CSS-sticky "pin" (no position:fixed swap → no layout shift). JS only moves the track.
      const measure = () => {
        const dx = Math.max(0, tr.scrollWidth - window.innerWidth);
        setTravel(Math.max(dx, window.innerHeight * 1.5));
        return dx;
      };
      let dx = measure();
      setPinned(true);
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onRefresh: () => {
          dx = measure();
        },
        onUpdate: (self) => {
          const p = self.progress;
          tr.style.transform = `translate3d(${-p * dx}px,0,0)`;
          el.style.backgroundColor = colorAt(p);
          if (sun.current) sun.current.style.left = `${p * 100}%`;
          setDark(p > DARK_AT);
        },
      });
      el.style.backgroundColor = colorAt(0);
      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);
      return () => {
        st.kill();
        window.removeEventListener("resize", onResize);
        setPinned(false);
        setTravel(0);
        tr.style.transform = "";
        el.style.backgroundColor = "";
      };
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (travel) ScrollTrigger.refresh();
  }, [travel]);

  useEffect(() => {
    // fonts/images can change widths after load
    const t = setTimeout(() => ScrollTrigger.refresh(), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="day-title"
      className={`relative transition-colors duration-base ${dark ? "theme-dark" : ""} ${pinned ? "" : "bg-surface-2"}`}
      style={pinned ? { height: `calc(100svh + ${Math.round(travel)}px)` } : undefined}
    >
      <div className={`flex flex-col justify-center overflow-x-clip pb-6 pt-12 ${pinned ? "sticky top-0 h-[100svh] !justify-start lg:pt-16" : ""}`}>
        <div className="container-x">
          <p className="eyebrow flex items-center gap-2">
            <span aria-hidden className="rule-30 !w-3 opacity-70" />A day at Workbae
          </p>
          <h2 id="day-title" className="mt-2 max-w-[20ch] text-display-2 text-ink">
            The light changes. The focus doesn&apos;t.
          </h2>
          {/* timeline: the sun walks from 9:30 to 8:30 */}
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold tabular-nums text-ink-2" aria-hidden>
            <span>{site.day[0].time}</span>
            <span className="relative h-px flex-1 bg-line">
              <span ref={sun} className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" style={{ left: 0 }} />
            </span>
            <span>{site.day[site.day.length - 1].time}</span>
          </div>
        </div>

        <ol
          ref={track}
          className={`mt-5 flex gap-3 px-pad-x will-change-transform ${pinned ? "" : "snap-x snap-mandatory overflow-x-auto pb-2"}`}
          style={{ paddingInlineStart: "max(var(--pad-x), calc((100vw - var(--container)) / 2))" }}
        >
          {site.day.map((m, i) => (
            <li key={m.time} className="w-[min(64vw,28svh)] max-w-[320px] shrink-0 snap-start sm:w-[min(44vw,28svh)] lg:w-[min(22vw,30svh)]">
              <Photo photo={m.photo} tone={i / (site.day.length - 1)} sizes="(min-width:1024px) 26vw, 64vw" className="w-full" />
              <p className="mt-2 font-display text-lg text-ink">{m.time}</p>
              <h3 className="mt-0.5 font-sans text-base font-semibold text-ink">{m.title}</h3>
              <p className="mt-1 text-sm text-ink-2">{m.body}</p>
            </li>
          ))}
          <li aria-hidden className="w-px shrink-0" />
        </ol>
      </div>
    </section>
  );
}
