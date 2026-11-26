"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { detectTier, type Tier } from "@/lib/device";
import type { SceneState } from "./sceneState";

const Scene = dynamic(() => import("./Scene"), { ssr: false, loading: () => null });

type Props = {
  state: SceneState;
  framing?: "hero" | "focus";
  /** <picture> sources for the static poster; shown first and kept when 3D is off */
  poster: { desktop?: string; mobile: string; alt: string; position?: string };
  /** optional per-floor posters for the no-3D fallback, indexed like site.floors */
  floorPosters?: string[];
  activeFloor?: number;
  /** allow horizontal drag-to-rotate */
  draggable?: boolean;
  /** desktop cursor parallax */
  parallax?: boolean;
  /** start loading only when the stage is near the viewport */
  lazy?: boolean;
  className?: string;
  onTier?: (t: Tier) => void;
};

export default function BuildingStage({
  state,
  framing = "hero",
  poster,
  floorPosters,
  activeFloor = 0,
  draggable = true,
  parallax = false,
  lazy = false,
  className = "",
  onTier,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<Tier>("none");
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  // 1. decide tier after first paint, then load the canvas when the browser is idle
  useEffect(() => {
    const t = detectTier();
    setTier(t);
    onTier?.(t);
    if (t === "none") return;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => number }).requestIdleCallback;
      if (ric) ric(() => !cancelled && setLoad(true), { timeout: 1500 });
      else setTimeout(() => !cancelled && setLoad(true), 300);
    };
    if (lazy) {
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            start();
            io.disconnect();
          }
        },
        { rootMargin: "300px" },
      );
      if (wrap.current) io.observe(wrap.current);
      return () => {
        cancelled = true;
        io.disconnect();
      };
    }
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
  }, [lazy, onTier]);

  // 2. pause the render loop when off-screen
  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  // 3. drag to rotate (horizontal only, vertical swipes still scroll the page)
  useEffect(() => {
    const el = wrap.current;
    if (!el || !draggable || tier === "none") return;
    let down = false;
    let lastX = 0;
    const onDown = (e: PointerEvent) => {
      down = true;
      lastX = e.clientX;
      state.autoRotate = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      state.drag += (e.clientX - lastX) * 0.008;
      lastX = e.clientX;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      window.setTimeout(() => (state.autoRotate = true), 2500);
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [draggable, state, tier]);

  // 4. cursor parallax (desktop only)
  useEffect(() => {
    if (!parallax || tier !== "high") return;
    const onMove = (e: MouseEvent) => {
      state.px = (e.clientX / window.innerWidth) * 2 - 1;
      state.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [parallax, state, tier]);

  const showFloorPosters = tier === "none" && floorPosters?.length;

  return (
    <div ref={wrap} className={`${/\b(absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${draggable && tier !== "none" ? "cursor-grab active:cursor-grabbing" : ""} ${className}`}>
      {/* static poster: paints instantly, stays as the fallback */}
      <picture
        className="pointer-events-none absolute inset-0 transition-opacity duration-slow ease"
        style={{ opacity: ready || showFloorPosters ? 0 : 1 }}
      >
        {poster.desktop && <source media="(min-width: 1024px)" srcSet={poster.desktop} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={poster.mobile}
          alt={poster.alt}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-contain"
          style={{ objectPosition: poster.position ?? "50% 50%" }}
        />
      </picture>

      {showFloorPosters &&
        floorPosters!.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt=""
            aria-hidden
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-slow ease"
            style={{ opacity: i === activeFloor ? 1 : 0, objectPosition: poster.position ?? "50% 50%" }}
          />
        ))}

      {load && tier !== "none" && (
        <div className="absolute inset-0 transition-opacity duration-slow ease" style={{ opacity: ready ? 1 : 0 }}>
          <Scene
            state={state}
            quality={tier === "high" ? "high" : "low"}
            active={visible}
            framing={framing}
            onReady={() => setReady(true)}
          />
        </div>
      )}
    </div>
  );
}
