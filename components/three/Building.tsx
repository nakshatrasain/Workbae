"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { palette, type SceneState } from "./sceneState";

/* ───────────── dimensions (1 unit ≈ 3 m) ───────────── */
const W = 7; // width  (x)
const D = 4.6; // depth (z)
const FH = 1.15; // floor-to-floor
const SLAB = 0.12;
const CLEAR = FH - SLAB;
const GAP = 1.45; // extra separation per floor when exploded
const CORE = { x: 2.85, z: -1.45, w: 1.3, d: 1.7 }; // stair / lift core, back-right

type Quality = "low" | "high";
type Item = { p: [number, number, number]; s: [number, number, number]; r?: number };

/* ───────────── shared materials ───────────── */
const mat = {
  maquette: new THREE.MeshStandardMaterial({ color: palette.maquette, roughness: 0.85 }),
  core: new THREE.MeshStandardMaterial({ color: palette.core, roughness: 0.9 }),
  board: new THREE.MeshStandardMaterial({ color: palette.board, roughness: 0.95 }),
  oak: new THREE.MeshStandardMaterial({ color: palette.oak, roughness: 0.7 }),
  chair: new THREE.MeshStandardMaterial({ color: palette.chair, roughness: 0.8 }),
  pot: new THREE.MeshStandardMaterial({ color: palette.terracotta, roughness: 0.9 }),
  sage: new THREE.MeshStandardMaterial({ color: palette.sage, roughness: 0.9, flatShading: true }),
  lamp: new THREE.MeshStandardMaterial({ color: palette.lamp, emissive: palette.lamp, emissiveIntensity: 2.2 }),
  partition: new THREE.MeshStandardMaterial({ color: palette.maquette, roughness: 0.4, transparent: true, opacity: 0.55 }),
};

function glassMaterial(quality: Quality, frosted = false) {
  if (quality === "high" && !frosted) {
    return new THREE.MeshPhysicalMaterial({
      color: palette.glass,
      roughness: 0.08,
      metalness: 0,
      transmission: 0.55,
      thickness: 0.04,
      ior: 1.4,
      transparent: true,
      opacity: 0.9,
      emissive: palette.glow,
      emissiveIntensity: 0.14,
      envMapIntensity: 1.2,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }
  return new THREE.MeshPhysicalMaterial({
    color: palette.glass,
    roughness: frosted ? 0.6 : 0.12,
    metalness: 0,
    transparent: true,
    opacity: frosted ? 0.5 : 0.2,
    emissive: palette.glow,
    emissiveIntensity: frosted ? 0.18 : 0.12,
    envMapIntensity: 1.4,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

/* ───────────── geometry ───────────── */
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const unitCyl = new THREE.CylinderGeometry(0.5, 0.42, 1, 10);
const foliage = new THREE.IcosahedronGeometry(0.5, 0);
const lampGeo = new THREE.SphereGeometry(0.5, 8, 6);

/* ───────────── instancing helper ───────────── */
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();

function Instanced({
  items,
  geometry,
  material,
  shadows,
}: {
  items: Item[];
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  shadows: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    items.forEach((it, i) => {
      _q.setFromEuler(_e.set(0, it.r ?? 0, 0));
      _m.compose(_v.set(...it.p), _q, _s.set(...it.s));
      mesh.setMatrixAt(i, _m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);
  if (!items.length) return null;
  return (
    <instancedMesh
      ref={ref}
      args={[geometry, material, items.length]}
      castShadow={shadows}
      receiveShadow={shadows}
    />
  );
}

/* ───────────── furniture kit (local coords → world via rotation) ───────────── */
type Kit = {
  oak: Item[];
  white: Item[];
  chair: Item[];
  pot: Item[];
  leaf: Item[];
  lamp: Item[];
  partition: Item[];
};
const emptyKit = (): Kit => ({ oak: [], white: [], chair: [], pot: [], leaf: [], lamp: [], partition: [] });

function place(list: Item[], x: number, z: number, r: number, it: Item) {
  const c = Math.cos(r);
  const s = Math.sin(r);
  const [lx, ly, lz] = it.p;
  list.push({ p: [x + lx * c + lz * s, ly, z - lx * s + lz * c], s: it.s, r: r + (it.r ?? 0) });
}

function desk(k: Kit, x: number, z: number, r = 0, lamp = false) {
  place(k.oak, x, z, r, { p: [0, 0.27, 0], s: [0.56, 0.025, 0.3] });
  place(k.white, x, z, r, { p: [-0.26, 0.13, 0], s: [0.025, 0.26, 0.28] });
  place(k.white, x, z, r, { p: [0.26, 0.13, 0], s: [0.025, 0.26, 0.28] });
  if (lamp) place(k.lamp, x, z, r, { p: [0.18, 0.33, -0.08], s: [0.05, 0.05, 0.05] });
}

function chair(k: Kit, x: number, z: number, r = 0) {
  place(k.chair, x, z, r, { p: [0, 0.16, 0], s: [0.17, 0.03, 0.17] });
  place(k.chair, x, z, r, { p: [0, 0.27, -0.08], s: [0.17, 0.2, 0.025] });
  place(k.chair, x, z, r, { p: [0, 0.08, 0], s: [0.03, 0.16, 0.03] });
}

function table(k: Kit, x: number, z: number, w: number, d: number, r = 0) {
  place(k.oak, x, z, r, { p: [0, 0.27, 0], s: [w, 0.03, d] });
  place(k.white, x, z, r, { p: [0, 0.13, 0], s: [w * 0.6, 0.26, d * 0.3] });
}

function plant(k: Kit, x: number, z: number, big = false) {
  const f = big ? 1.3 : 1;
  k.pot.push({ p: [x, 0.07 * f, z], s: [0.14 * f, 0.14 * f, 0.14 * f] });
  k.leaf.push({ p: [x, 0.25 * f, z], s: [0.3 * f, 0.34 * f, 0.3 * f], r: x * 3 });
}

function wall(k: Kit, x: number, z: number, len: number, along: "x" | "z", h = 0.5) {
  k.partition.push({ p: [x, h / 2, z], s: along === "x" ? [len, h, 0.025] : [0.025, h, len] });
}

/* ───────────── floor layouts ───────────── */
function coworking(q: Quality): Kit {
  const k = emptyKit();
  const n = q === "high" ? 8 : 5;
  const x0 = -3.0;
  const step = q === "high" ? 0.62 : 0.95;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * step;
    // bench of desks facing each other, window side
    desk(k, x, 1.55, 0, i % 3 === 0);
    chair(k, x, 1.85, Math.PI);
    desk(k, x, 1.22, Math.PI, i % 3 === 1);
    chair(k, x, 0.92, 0);
  }
  // two 4-seater cabins, back-left
  for (const cx of [-2.75, -1.45]) {
    table(k, cx, -1.5, 0.5, 0.36);
    chair(k, cx - 0.17, -1.2, Math.PI);
    chair(k, cx + 0.17, -1.2, Math.PI);
    chair(k, cx - 0.17, -1.8, 0);
    chair(k, cx + 0.17, -1.8, 0);
    k.lamp.push({ p: [cx, 0.34, -1.5], s: [0.05, 0.05, 0.05] });
  }
  wall(k, -2.1, -1.4, 1.5, "z");
  wall(k, -0.8, -1.4, 1.5, "z");
  wall(k, -2.1, -0.65, 2.6, "x");
  // meeting room
  table(k, 0.55, -1.5, 1.1, 0.42);
  for (const dx of [-0.35, 0, 0.35]) {
    chair(k, 0.55 + dx, -1.15, Math.PI);
    chair(k, 0.55 + dx, -1.85, 0);
  }
  k.lamp.push({ p: [0.55, 0.34, -1.5], s: [0.06, 0.06, 0.06] });
  wall(k, 0.55, -0.65, 1.7, "x");
  wall(k, 1.45, -1.4, 1.5, "z");
  // phone booth
  k.white.push({ p: [2.9, 0.3, 0.05], s: [0.42, 0.6, 0.42] });
  // plants
  plant(k, -3.2, 0.1, true);
  plant(k, 1.9, 1.75);
  if (q === "high") {
    plant(k, 0.3, 0.1);
    plant(k, 2.2, -0.1);
  }
  return k;
}

function teamFloor(q: Quality): Kit {
  const k = emptyKit();
  const rows = q === "high" ? [1.45, 0.35, -0.75] : [1.3, -0.2];
  const seats = q === "high" ? 6 : 4;
  for (const z of rows) {
    table(k, -0.9, z, 3.6, 0.42);
    for (let i = 0; i < seats; i++) {
      const x = -2.5 + (i * 3.2) / (seats - 1);
      chair(k, x, z + 0.32, Math.PI);
      chair(k, x, z - 0.32, 0);
    }
    k.lamp.push({ p: [-1.8, 0.34, z], s: [0.05, 0.05, 0.05] }, { p: [0.2, 0.34, z], s: [0.05, 0.05, 0.05] });
  }
  // lounge
  k.white.push({ p: [2.4, 0.1, 1.6], s: [1.0, 0.2, 0.36] }, { p: [2.4, 0.22, 1.82], s: [1.0, 0.24, 0.08] });
  table(k, 2.4, 1.05, 0.5, 0.3);
  plant(k, 1.6, 1.7, true);
  plant(k, -3.2, -1.9, true);
  if (q === "high") plant(k, 1.75, -0.3);
  return k;
}

function residentFloor(q: Quality): Kit {
  const k = emptyKit();
  const pods = q === "high" ? [-2.4, -0.9, 0.6] : [-2.2, 0.2];
  for (const x of pods) {
    for (const z of [1.2, -0.7]) {
      desk(k, x - 0.3, z + 0.17, 0, true);
      desk(k, x + 0.3, z + 0.17, 0);
      desk(k, x - 0.3, z - 0.17, Math.PI);
      desk(k, x + 0.3, z - 0.17, Math.PI);
    }
  }
  plant(k, 2.0, 1.6, true);
  return k;
}

/* ───────────── one floor ───────────── */
function Floor({
  kit,
  quality,
  frosted,
  glass,
}: {
  kit: Kit;
  quality: Quality;
  frosted?: boolean;
  glass: THREE.Material;
}) {
  const shadows = quality === "high";
  const inset = 0.06;

  // façade mullions along front (+z) and left (−x) glass
  const mullions = useMemo(() => {
    const out: Item[] = [];
    const n = Math.round(W / 0.7);
    for (let i = 1; i < n; i++) out.push({ p: [-W / 2 + (i * W) / n, CLEAR / 2, D / 2 - inset], s: [0.035, CLEAR, 0.035] });
    const m = Math.round(D / 0.7);
    for (let i = 1; i < m; i++) out.push({ p: [-W / 2 + inset, CLEAR / 2, -D / 2 + (i * D) / m], s: [0.035, CLEAR, 0.035] });
    // corner columns
    for (const [x, z] of [
      [-W / 2 + inset, D / 2 - inset],
      [W / 2 - inset, D / 2 - inset],
      [-W / 2 + inset, -D / 2 + inset],
    ] as const)
      out.push({ p: [x, CLEAR / 2, z], s: [0.09, CLEAR, 0.09] });
    return out;
  }, []);

  return (
    <group>
      {/* slab */}
      <mesh geometry={unitBox} material={mat.maquette} position={[0, -SLAB / 2, 0]} scale={[W, SLAB, D]} castShadow={shadows} receiveShadow />
      {/* back wall (solid, gives interior light a surface) */}
      <mesh geometry={unitBox} material={mat.maquette} position={[-0.6, CLEAR / 2, -D / 2 + 0.04]} scale={[W - 2.6 + 0.8, CLEAR, 0.08]} castShadow={shadows} receiveShadow />
      {/* core */}
      <mesh geometry={unitBox} material={mat.core} position={[CORE.x, CLEAR / 2, CORE.z]} scale={[CORE.w, CLEAR, CORE.d]} castShadow={shadows} receiveShadow />
      {/* glass: front, left, right (front of core) */}
      <mesh geometry={unitBox} material={glass} position={[0, CLEAR / 2, D / 2 - inset]} scale={[W - 2 * inset, CLEAR, 0.02]} />
      <mesh geometry={unitBox} material={glass} position={[-W / 2 + inset, CLEAR / 2, 0]} scale={[0.02, CLEAR, D - 2 * inset]} />
      <mesh geometry={unitBox} material={glass} position={[W / 2 - inset, CLEAR / 2, (D / 2 + CORE.z + CORE.d / 2) / 2]} scale={[0.02, CLEAR, D / 2 - (CORE.z + CORE.d / 2) - inset]} />
      <Instanced items={mullions} geometry={unitBox} material={mat.maquette} shadows={shadows} />
      {/* furniture */}
      <Instanced items={kit.oak} geometry={unitBox} material={mat.oak} shadows={shadows} />
      <Instanced items={kit.white} geometry={unitBox} material={mat.maquette} shadows={shadows} />
      <Instanced items={kit.chair} geometry={unitBox} material={mat.chair} shadows={shadows} />
      <Instanced items={kit.pot} geometry={unitCyl} material={mat.pot} shadows={shadows} />
      <Instanced items={kit.leaf} geometry={foliage} material={mat.sage} shadows={shadows} />
      <Instanced items={kit.lamp} geometry={lampGeo} material={mat.lamp} shadows={false} />
      <Instanced items={kit.partition} geometry={unitBox} material={frosted ? mat.maquette : mat.partition} shadows={shadows} />
    </group>
  );
}

/* ───────────── building ───────────── */
const damp = THREE.MathUtils.damp;

export function Building({ state, quality }: { state: SceneState; quality: Quality }) {
  const kits = useMemo(() => [residentFloor(quality), teamFloor(quality), coworking(quality)], [quality]);
  const glass = useMemo(() => [glassMaterial(quality, true), glassMaterial(quality), glassMaterial(quality)], [quality]);

  const floors = useRef<(THREE.Group | null)[]>([]);
  const lights = useRef<(THREE.PointLight | null)[]>([]);
  const roof = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const yaw = useRef(-0.2);
  const lift = useRef([0, 0, 0]);
  const glow = useRef([1, 1, 1]);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 20);
    const e = state.explode;

    // rotation: turntable when assembled, settle to the "home" 3/4 view when exploded
    if (spin.current) {
      if (state.autoRotate && e < 0.05) yaw.current += dt * 0.12;
      const target = e > 0.05 ? Math.round((yaw.current + state.drag) / (Math.PI * 2)) * Math.PI * 2 - state.drag : yaw.current;
      yaw.current = damp(yaw.current, target, 2.2, dt);
      spin.current.rotation.y = yaw.current + state.drag;
    }

    for (let i = 0; i < 3; i++) {
      const g = floors.current[i];
      if (!g) continue;
      const focusIdx = 2 - i; // site.floors is top-first
      const near = Math.max(0, 1 - Math.abs(state.focus - focusIdx)); // 1 when this floor is in focus
      lift.current[i] = damp(lift.current[i], e * near * 0.35, 6, dt);
      g.position.y = i * FH + e * i * GAP + lift.current[i];
      g.position.z = lift.current[i] * 0.6;

      glow.current[i] = damp(glow.current[i], 1 - e * 0.65 + e * near * 0.9, 5, dt);
      const L = lights.current[i];
      if (L) L.intensity = 3.6 * glow.current[i];
    }
    if (roof.current) roof.current.position.y = 3 * FH + e * 3 * GAP + e * 1.6;
  });

  return (
    <group position={[0, 0.25, 0]}>
      {/* sandstone board the maquette sits on */}
      <mesh geometry={unitBox} material={mat.board} position={[0, -0.25 / 2 - SLAB, 0]} scale={[W + 2.6, 0.25, D + 2.6]} receiveShadow />
      <group ref={spin}>
        {[0, 1, 2].map((i) => (
          <group key={i} ref={(el) => void (floors.current[i] = el)}>
            <Floor kit={kits[i]} quality={quality} frosted={i === 0} glass={glass[i]} />
            <pointLight
              ref={(el) => void (lights.current[i] = el)}
              position={[-0.6, CLEAR * 0.7, 0.6]}
              color={palette.glow}
              intensity={2.4}
              distance={6}
              decay={1.6}
            />
          </group>
        ))}
        {/* roof */}
        <group ref={roof} position={[0, 3 * FH, 0]}>
          <mesh geometry={unitBox} material={mat.maquette} position={[0, -SLAB / 2, 0]} scale={[W, SLAB, D]} castShadow={quality === "high"} receiveShadow />
          <mesh geometry={unitBox} material={mat.maquette} position={[0, 0.08, D / 2 - 0.03]} scale={[W, 0.16, 0.06]} castShadow={quality === "high"} />
          <mesh geometry={unitBox} material={mat.maquette} position={[-W / 2 + 0.03, 0.08, 0]} scale={[0.06, 0.16, D]} castShadow={quality === "high"} />
          <mesh geometry={unitBox} material={mat.core} position={[CORE.x, 0.3, CORE.z]} scale={[CORE.w, 0.6, CORE.d]} castShadow={quality === "high"} />
        </group>
      </group>
    </group>
  );
}

export const BUILDING_HEIGHT = 3 * FH;
export const FLOOR_HEIGHT = FH;
export const EXPLODE_GAP = GAP;
