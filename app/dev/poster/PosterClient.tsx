"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { createSceneState } from "@/components/three/sceneState";

const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });

export default function PosterClient() {
  const [params, setParams] = useState<URLSearchParams | null>(null);
  const [done, setDone] = useState(false);
  useEffect(() => setParams(new URLSearchParams(window.location.search)), []);
  const state = useMemo(() => createSceneState({ autoRotate: false }), []);
  if (!params) return null;
  state.explode = Number(params.get("explode") ?? 0);
  state.focus = Number(params.get("focus") ?? 0);
  state.shiftX = Number(params.get("shift") ?? 0);
  const framing = (params.get("framing") as "hero" | "focus") ?? "hero";
  const quality = (params.get("q") as "low" | "high") ?? "high";
  return (
    <div style={{ position: "fixed", inset: 0, background: "transparent" }}>
      <Scene
        state={state}
        quality={quality}
        active={!done}
        framing={framing}
        onReady={() =>
          setTimeout(() => {
            setDone(true); // freeze the frame so the capture is cheap
            setTimeout(() => document.body.setAttribute("data-ready", "1"), 300);
          }, 2500)
        }
      />
    </div>
  );
}
