"use client";

import { createElement } from "react";
import Script from "next/script";

export default function InteractiveModel() {
  return (
    <>
      <Script
        type="module"
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        strategy="afterInteractive"
      />
      {createElement("model-viewer", {
        src: "/models/thiza.gltf",
        alt: "Interactive 3D self-portrait of Thabo Raliile",
        "camera-controls": true,
        "auto-rotate": true,
        "rotation-per-second": "12deg",
        "interaction-prompt": "auto",
        "shadow-intensity": "0.8",
        exposure: "1",
        loading: "eager",
      })}
    </>
  );
}
