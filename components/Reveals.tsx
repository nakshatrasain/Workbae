"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/device";

/** One quiet entrance for every [data-reveal] element: rise 24px + fade, 600ms, token easing. */
export function Reveals() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    gsap.set(els, { opacity: 0, y: 24 });
    const batch = ScrollTrigger.batch(els, {
      start: "top 88%",
      once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.6, ease: "power4.out", stagger: 0.08, overwrite: true }),
    });
    // icon stroke-draw
    const draws = gsap.utils.toArray<HTMLElement>("[data-draw]");
    draws.forEach((d) => d.classList.add("js-draw"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-drawn"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -15% 0px" },
    );
    draws.forEach((d) => io.observe(d));
    return () => {
      batch.forEach((t) => t.kill());
      io.disconnect();
    };
  }, []);
  return null;
}
