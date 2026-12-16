"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { StudioLighting } from "./StudioLighting";
import {
  ArtisanalChocolates3D,
  BotanicalFlowers3D,
  GoldChainBracelet3D,
  LuxuryGiftBox3D,
  LuxuryWatch3D,
  PerfumeBottle3D,
} from "./PbrGiftModels";

function HeroFocalStage({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);

    if (reducedMotion) {
      groupRef.current.rotation.y = -0.35;
      if (lidRef.current) lidRef.current.rotation.x = -0.58;
      return;
    }

    const t = state.clock.elapsedTime;
    const targetRotY = -0.32 + Math.sin(t * 0.35) * 0.08 + pointer.x * 0.14;
    const targetRotX = 0.04 + pointer.y * 0.05;

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotY,
      3.5,
      dt
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetRotX,
      3.5,
      dt
    );

    if (lidRef.current) {
      // Slightly ajar obsidian lid catching warm studio light
      lidRef.current.rotation.x = THREE.MathUtils.damp(
        lidRef.current.rotation.x,
        -0.64 + Math.sin(t * 0.5) * 0.025,
        4,
        dt
      );
    }
  });

  return (
    <group ref={groupRef} position={[0.72, -0.18, 0]} scale={1.0}>
      <LuxuryGiftBox3D lidGroupRef={lidRef} />
      <group position={[-0.96, -0.18, -0.46]} rotation={[0, 0.25, 0]}>
        <PerfumeBottle3D />
      </group>
      <group position={[0.05, -0.18, -0.46]} rotation={[0.08, -0.15, 0]}>
        <LuxuryWatch3D />
      </group>
      <group position={[0.08, -0.16, 0.34]}>
        <GoldChainBracelet3D />
      </group>
      <group position={[1.02, -0.14, -0.04]} rotation={[0.05, -0.25, 0]}>
        <BotanicalFlowers3D />
      </group>
      <group position={[-0.96, -0.24, 0.52]}>
        <ArtisanalChocolates3D />
      </group>
    </group>
  );
}

export default function Hero3DCanvas({ isVisible }: { isVisible: boolean }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isVisible ? "always" : "never"}
      camera={{ position: [-0.4, 2.25, 5.15], fov: 36, near: 0.1, far: 35 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      className="h-full w-full"
    >
      <StudioLighting enableShadows={false} />
      <HeroFocalStage reducedMotion={reducedMotion} />
    </Canvas>
  );
}
