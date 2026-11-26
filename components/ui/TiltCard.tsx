"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef, useState, useEffect, type ReactNode } from "react";

const MAX = 6; // degrees

/** Card that leans toward the cursor (max 6°). Off for touch and reduced motion. Shadow stays put: the light doesn't move. */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches), []);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const cfg = { stiffness: 220, damping: 22, mass: 0.6 };
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [MAX, -MAX]), cfg);
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-MAX, MAX]), cfg);
  const on = fine && !reduce;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={on ? { rotateX: rx, rotateY: ry, transformPerspective: 1200 } : undefined}
      onPointerMove={(e) => {
        if (!on || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
