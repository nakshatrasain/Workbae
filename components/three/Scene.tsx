"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Building, BUILDING_HEIGHT, EXPLODE_GAP, FLOOR_HEIGHT } from "./Building";
import { palette, type SceneState } from "./sceneState";

const FOV = 24;
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const AZIMUTH = Math.PI / 4; // 3/4 view → building edges read at ~30°
const damp = THREE.MathUtils.damp;

function CameraRig({ state, framing }: { state: SceneState; framing: "hero" | "focus" }) {
  const { camera, size } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const s = useRef({ az: AZIMUTH, el: 0.55, ty: BUILDING_HEIGHT * 0.45, dist: 30, px: 0, py: 0 });
  const look = useRef(new THREE.Vector3());

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 20);
    const e = state.explode;
    const r = s.current;
    r.px = damp(r.px, state.px, 3, dt);
    r.py = damp(r.py, state.py, 3, dt);

    // which floor is in focus (continuous), and its exploded height
    const floorIdx = 2 - state.focus;
    const focusY = floorIdx * FLOOR_HEIGHT + e * floorIdx * EXPLODE_GAP + 0.6;
    const heroY = BUILDING_HEIGHT * 0.42;
    const ty = THREE.MathUtils.lerp(heroY, focusY, e);

    // fit building to frame for any aspect ratio, respecting the right-shift
    const aspect = size.width / Math.max(1, size.height);
    const shift = state.shiftX;
    const needW = THREE.MathUtils.lerp(framing === "hero" ? 13.2 : 10.6, 10.4, e);
    const frameH = THREE.MathUtils.lerp(framing === "hero" ? 10 : 8.2, 8.0, e);
    const visH = Math.max(frameH, needW / (1 - 2 * shift) / aspect);
    const dist = visH / (2 * TAN);

    r.az = damp(r.az, AZIMUTH + r.px * 0.06, 4, dt);
    r.el = damp(r.el, THREE.MathUtils.lerp(0.52, 0.66, e) - r.py * 0.04, 4, dt);
    r.ty = damp(r.ty, ty, 3.5, dt);
    r.dist = damp(r.dist, dist, 3.5, dt);

    cam.position.set(
      Math.sin(r.az) * Math.cos(r.el) * r.dist,
      r.ty + Math.sin(r.el) * r.dist,
      Math.cos(r.az) * Math.cos(r.el) * r.dist,
    );
    cam.lookAt(look.current.set(0, r.ty, 0));
    cam.setViewOffset(size.width, size.height, -shift * size.width, 0, size.width, size.height);
  });
  return null;
}

/** Tells the parent the first frame is on screen so it can cross-fade from the poster. */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  const n = useRef(0);
  useFrame(() => {
    n.current++;
    if (n.current === 3) onReady?.();
  });
  return null;
}

export default function Scene({
  state,
  quality,
  active,
  framing = "hero",
  onReady,
}: {
  state: SceneState;
  quality: "low" | "high";
  active: boolean;
  framing?: "hero" | "focus";
  onReady?: () => void;
}) {
  const high = quality === "high";
  const dprCap = high ? 2 : 1.5;

  useEffect(() => () => THREE.Cache.clear(), []);

  return (
    <Canvas
      dpr={[1, dprCap]}
      frameloop={active ? "always" : "never"}
      shadows={high ? "soft" : false}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: false }}
      camera={{ fov: FOV, near: 1, far: 120, position: [20, 14, 20] }}
      style={{ touchAction: "pan-y" }}
      aria-hidden
    >
      <hemisphereLight args={["#fff3e4", "#2a211a", 0.55]} />
      {/* key light: top-left of frame, matches the UI light source */}
      <directionalLight
        position={[-6, 13, 9]}
        intensity={2.1}
        color={palette.key}
        castShadow={high}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={9}
        shadow-camera-bottom={-6}
        shadow-camera-far={40}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[8, 4, -4]} intensity={0.25} color={palette.fill} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#fff1df" position={[-6, 6, 6]} scale={[8, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.6} color="#ffcfa3" position={[6, 2, -4]} scale={[6, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={0.4} color="#ffffff" position={[0, 9, 0]} scale={4} />
      </Environment>
      <Building state={state} quality={quality} />
      <CameraRig state={state} framing={framing} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
