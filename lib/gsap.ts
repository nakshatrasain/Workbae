"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power4.out", duration: 0.6 }); // power4.out == cubic-bezier(0.22,1,0.36,1), the token easing
}

export { gsap, ScrollTrigger };
