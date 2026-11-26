"use client";

export type Tier = "none" | "low" | "high";

/**
 * Decide how much 3D this device gets.
 *  none → static poster only (reduced motion, data saver, very weak device, no WebGL)
 *  low  → phones / tablets: DPR ≤ 1.5, fewer instances, no transmission or shadow maps
 *  high → desktop
 */
export function detectTier(): Tier {
  if (typeof window === "undefined") return "none";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "none";

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return "none";
  if (nav.connection?.effectiveType && /(^|-)2g$/.test(nav.connection.effectiveType)) return "none";
  if ((nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2) return "none";
  if (!hasWebGL()) return "none";

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const small = window.innerWidth < 1024;
  return coarse || small ? "low" : "high";
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function isMobileLayout() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
