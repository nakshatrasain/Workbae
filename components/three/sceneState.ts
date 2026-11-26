/**
 * Mutable, render-loop-friendly state shared between scroll code (GSAP / carousel)
 * and the R3F scene. Written outside React; read inside useFrame. No re-renders.
 */
export type SceneState = {
  /** 0 = assembled building, 1 = fully exploded axonometric */
  explode: number;
  /** continuous index into site.floors (0 = top floor). Only matters when exploded. */
  focus: number;
  /** pointer position in -1..1 for desktop parallax */
  px: number;
  py: number;
  /** accumulated drag rotation (radians) */
  drag: number;
  /** fraction of canvas width to push the building to the right (desktop hero layout) */
  shiftX: number;
  /** auto-rotate when assembled */
  autoRotate: boolean;
};

export const createSceneState = (init: Partial<SceneState> = {}): SceneState => ({
  explode: 0,
  focus: 0,
  px: 0,
  py: 0,
  drag: 0,
  shiftX: 0,
  autoRotate: true,
  ...init,
});

/**
 * 3D palette. Mirrors styles/tokens.css: maquette white, sandstone board,
 * oak, terracotta (pots only — the accent stays rare even in 3D), warm interior light.
 */
export const palette = {
  maquette: "#f4f0e9",
  core: "#e9e2d7",
  board: "#cdbda5",
  boardEdge: "#b8a68b",
  oak: "#c49a6c",
  chair: "#6f675f",
  terracotta: "#b5532e",
  sage: "#7d8a63",
  glass: "#f3e3cc",
  glow: "#ffb46e",
  lamp: "#ffd29a",
  key: "#fff1df",
  fill: "#ffd9b8",
} as const;
