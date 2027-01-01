"use client";

import { createElement, useEffect, useState } from "react";
import Script from "next/script";

export default function InteractiveModel() {
  const [autoRotate, setAutoRotate] = useState(false);

  useEffect(() => {
    setAutoRotate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <>
      <Script
        type="module"
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        strategy="afterInteractive"
      />
      {createElement("model-viewer", {
        src: "/models/thiza-enhanced.glb",
        alt: "Interactive 3D self-portrait of Thabo Raliile",
        "camera-controls": true,
        "auto-rotate": autoRotate ? true : undefined,
        "rotation-per-second": "10deg",
        "interaction-prompt": "auto",
        "environment-image": "neutral",
        "tone-mapping": "aces",
        "shadow-intensity": "1.15",
        "shadow-softness": "0.9",
        exposure: "1.3",
        "camera-orbit": "0deg 75deg 105%",
        "disable-pan": true,
        "touch-action": "pan-y",
        loading: "eager",
        reveal: "auto",
      })}
    </>
  );
}
