"use client";

import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { StudioLighting } from "./StudioLighting";
import { GiftAssemblyScene } from "./GiftAssemblyScene";

interface GiftAssemblyCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isVisible: boolean;
}

export default function GiftAssemblyCanvas({
  scrollProgressRef,
  isVisible,
}: GiftAssemblyCanvasProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-canvas p-8 text-center">
        <p className="max-w-md text-sm text-pearl">
          Interactive 3D view requires WebGL support. Please enable hardware acceleration in your
          browser to explore the 3D gift assembly.
        </p>
      </div>
    );
  }

  return (
    <Canvas
      shadows={!isMobile}
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      frameloop={isVisible ? "always" : "never"}
      camera={{ position: [-0.9, 2.75, 4.55], fov: isMobile ? 46 : 38, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          setWebglError(true);
        });
      }}
      className="h-full w-full"
    >
      <StudioLighting enableShadows={!isMobile} />
      <GiftAssemblyScene scrollProgressRef={scrollProgressRef} isMobile={isMobile} />
    </Canvas>
  );
}
