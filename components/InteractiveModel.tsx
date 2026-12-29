"use client";

import Script from "next/script";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string; alt?: string; "camera-controls"?: boolean; "auto-rotate"?: boolean;
        "rotation-per-second"?: string; "interaction-prompt"?: string; "shadow-intensity"?: string;
        exposure?: string; "environment-image"?: string; ar?: boolean; loading?: string;
      };
    }
  }
}

export default function InteractiveModel() {
  return (
    <>
      <Script
        type="module"
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        strategy="afterInteractive"
      />
      <model-viewer
        src="/models/thiza.gltf"
        alt="Interactive 3D self-portrait of Thabo Raliile"
        camera-controls
        auto-rotate
        rotation-per-second="12deg"
        interaction-prompt="auto"
        shadow-intensity="0.8"
        exposure="1"
        loading="eager"
      />
    </>
  );
}
