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
        "rotation-per-second": "12deg",
        "interaction-prompt": "auto",
        "shadow-intensity": "0.8",
        exposure: "1.12",
        loading: "eager",
      })}
    </>
  );
}
