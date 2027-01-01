"use client";

import { createElement, useEffect, useRef, useState } from "react";
import Script from "next/script";

type PortraitMaterial = {
  pbrMetallicRoughness?: {
    setRoughnessFactor?: (value: number) => void;
    setMetallicFactor?: (value: number) => void;
  };
};

type PortraitViewer = HTMLElement & {
  model?: {
    materials?: PortraitMaterial[];
  };
};

export default function InteractiveModel() {
  const [autoRotate, setAutoRotate] = useState(false);
  const viewerRef = useRef<PortraitViewer | null>(null);

  useEffect(() => {
    setAutoRotate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    // The source model uses one combined material. A restrained roughness
    // adjustment softens its overly matte finish without changing its texture,
    // geometry, colours or identity.
    const refineMaterial = () => {
      const materials = viewer.model?.materials ?? [];
      for (const material of materials) {
        const pbr = material.pbrMetallicRoughness;
        pbr?.setRoughnessFactor?.(0.78);
        pbr?.setMetallicFactor?.(0);
      }
    };

    viewer.addEventListener("load", refineMaterial);
    if (viewer.model) refineMaterial();

    return () => viewer.removeEventListener("load", refineMaterial);
  }, []);

  return (
    <>
      <Script
        type="module"
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        strategy="afterInteractive"
      />
      {createElement("model-viewer", {
        ref: viewerRef,
        src: "/models/thiza.gltf",
        alt: "Interactive 3D self-portrait of Thabo Raliile",
        "camera-controls": true,
        "camera-orbit": "180deg 75deg auto",
        "auto-rotate": autoRotate ? true : undefined,
        "rotation-per-second": "12deg",
        "interaction-prompt": "auto",
        "shadow-intensity": "1",
        "shadow-softness": "0.9",
        "environment-image": "neutral",
        "tone-mapping": "aces",
        exposure: "1.08",
        loading: "eager",
      })}
    </>
  );
}
