"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";
import BuildingStage from "../three/BuildingStage";
import { createSceneState } from "../three/sceneState";
import { FloorCopy } from "./FloorCopy";

const FLOOR_POSTERS = site.floors.map((_, i) => asset(`/poster/floor-${i}.webp`));

/** Mobile: the exploded building as a stepped carousel. Tabs + swipe + prev/next. */
export function FloorsCarousel() {
  const state = useMemo(() => createSceneState({ explode: 1, focus: 0, autoRotate: false }), []);
  const [i, setI] = useState(0);
  const dir = useRef(1);
  const reduce = useReducedMotion();
  const n = site.floors.length;

  useEffect(() => {
    state.focus = i;
  }, [i, state]);

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(n - 1, next));
    dir.current = clamped > i ? 1 : -1;
    setI(clamped);
  };

  // horizontal swipe on the copy
  const start = useRef<number | null>(null);

  return (
    <div className="pb-12 pt-6">
      <div className="container-x">
        <p className="eyebrow">The building</p>
        <h2 className="mt-2 text-2xl text-ink">Three floors, one calm address.</h2>
      </div>

      <div className="relative mt-3 h-[44svh] min-h-[300px]">
        <BuildingStage
          state={state}
          framing="focus"
          lazy
          draggable={false}
          poster={{ mobile: FLOOR_POSTERS[0], alt: "Exploded model of the Workbae building, floor by floor." }}
          floorPosters={FLOOR_POSTERS}
          activeFloor={i}
          className="absolute inset-0"
        />
      </div>

      <div className="container-x">
        <div role="tablist" aria-label="Floors" className="flex gap-1">
          {site.floors.map((f, k) => (
            <button
              key={f.level}
              role="tab"
              id={`floor-tab-${k}`}
              aria-selected={i === k}
              aria-controls="floor-panel"
              onClick={() => go(k)}
              className={`min-h-tap flex-1 rounded-full px-2 text-sm font-semibold transition-colors duration-fast ${
                i === k ? "bg-surface-2 text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {f.name.replace(" floor", "")}
            </button>
          ))}
        </div>

        <div
          id="floor-panel"
          role="tabpanel"
          aria-labelledby={`floor-tab-${i}`}
          className="relative mt-4 min-h-[400px] touch-pan-y"
          onPointerDown={(e) => (start.current = e.clientX)}
          onPointerUp={(e) => {
            if (start.current === null) return;
            const dx = e.clientX - start.current;
            start.current = null;
            if (Math.abs(dx) > 48) go(i + (dx < 0 ? 1 : -1));
          }}
        >
          <AnimatePresence mode="wait" initial={false} custom={dir.current}>
            <motion.div
              key={i}
              custom={dir.current}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir.current * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir.current * -24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <FloorCopy floor={site.floors[i]} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm tabular-nums text-ink-2" aria-live="polite">
            {i + 1} / {n}
          </span>
          <div className="flex gap-1">
            <StepButton label="Previous floor" disabled={i === 0} onClick={() => go(i - 1)} flip />
            <StepButton label="Next floor" disabled={i === n - 1} onClick={() => go(i + 1)} />
          </div>
        </div>
      </div>
    </div>
  );
}

function StepButton({ label, onClick, disabled, flip }: { label: string; onClick: () => void; disabled?: boolean; flip?: boolean }) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid h-tap w-6 place-items-center rounded-full text-ink shadow-[inset_0_0_0_1px_var(--c-line)] transition-opacity duration-fast disabled:opacity-40"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden style={{ transform: flip ? "scaleX(-1)" : undefined }}>
        <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
