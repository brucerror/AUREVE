"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import {
  ArtisanalChocolates3D,
  BotanicalFlowers3D,
  GoldChainBracelet3D,
  LuxuryGiftBox3D,
  LuxuryWatch3D,
  PerfumeBottle3D,
  PersonalisedCard3D,
  SatinRibbon3D,
} from "./PbrGiftModels";

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function segmentProgress(progress: number, start: number, end: number): number {
  const t = clamp01((progress - start) / (end - start));
  return t * t * (3 - 2 * t); // smoothstep
}

interface GiftAssemblySceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

export function GiftAssemblyScene({ scrollProgressRef, isMobile }: GiftAssemblySceneProps) {
  const { camera } = useThree();

  const rootRef = useRef<THREE.Group>(null);
  const perfumeRef = useRef<THREE.Group>(null);
  const watchRef = useRef<THREE.Group>(null);
  const braceletRef = useRef<THREE.Group>(null);
  const flowersRef = useRef<THREE.Group>(null);
  const chocolatesRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Group>(null);

  const smoothProgress = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothProgress.current = THREE.MathUtils.damp(
      smoothProgress.current,
      scrollProgressRef.current,
      9.5,
      dt
    );
    const p = smoothProgress.current;

    // 1. Fragrance (0.00 -> 0.22): descends & rotates into rear-left slot
    const tPerfume = segmentProgress(p, 0.01, 0.22);
    if (perfumeRef.current) {
      perfumeRef.current.position.set(
        THREE.MathUtils.lerp(-1.25, -0.96, tPerfume),
        THREE.MathUtils.lerp(3.1, -0.18, tPerfume),
        THREE.MathUtils.lerp(-0.9, -0.46, tPerfume)
      );
      perfumeRef.current.rotation.set(
        THREE.MathUtils.lerp(0.18, 0, tPerfume),
        THREE.MathUtils.lerp(-1.1, 0.22, tPerfume),
        0
      );
      const s = THREE.MathUtils.lerp(0.75, 1.0, tPerfume);
      perfumeRef.current.scale.setScalar(s);
    }

    // 2. Accessories — Watch (0.20 -> 0.38) & Chain Bracelet (0.28 -> 0.42)
    const tWatch = segmentProgress(p, 0.2, 0.38);
    if (watchRef.current) {
      watchRef.current.position.set(
        THREE.MathUtils.lerp(0.55, 0.05, tWatch),
        THREE.MathUtils.lerp(3.2, -0.18, tWatch),
        THREE.MathUtils.lerp(-0.95, -0.46, tWatch)
      );
      // Reveals dial clearly during descent before resting neatly
      watchRef.current.rotation.set(
        THREE.MathUtils.lerp(0.55, 0.08, tWatch),
        THREE.MathUtils.lerp(1.4, -0.15, tWatch),
        0
      );
      watchRef.current.scale.setScalar(THREE.MathUtils.lerp(0.7, 1.0, tWatch));
    }

    const tBracelet = segmentProgress(p, 0.28, 0.42);
    if (braceletRef.current) {
      braceletRef.current.position.set(
        THREE.MathUtils.lerp(0.65, 0.08, tBracelet),
        THREE.MathUtils.lerp(2.9, -0.16, tBracelet),
        THREE.MathUtils.lerp(0.45, 0.34, tBracelet)
      );
      braceletRef.current.rotation.set(0, THREE.MathUtils.lerp(0.9, 0.12, tBracelet), 0);
      braceletRef.current.scale.setScalar(THREE.MathUtils.lerp(0.4, 1.0, tBracelet));
    }

    // 3. Flowers (0.40 -> 0.60): sculptural blooms descend into right slot
    const tFlowers = segmentProgress(p, 0.4, 0.6);
    if (flowersRef.current) {
      const gentleSway = Math.sin(state.clock.elapsedTime * 1.1) * 0.025 * (1 - tFlowers * 0.5);
      flowersRef.current.position.set(
        THREE.MathUtils.lerp(1.45, 1.02, tFlowers),
        THREE.MathUtils.lerp(3.2, -0.14, tFlowers),
        THREE.MathUtils.lerp(-0.4, -0.04, tFlowers)
      );
      flowersRef.current.rotation.set(
        THREE.MathUtils.lerp(-0.22, 0.05, tFlowers),
        THREE.MathUtils.lerp(0.8, -0.25, tFlowers) + gentleSway,
        0
      );
      flowersRef.current.scale.setScalar(THREE.MathUtils.lerp(0.72, 1.05, tFlowers));
    }

    // 4. Chocolates (0.60 -> 0.74) & Personalised Card (0.68 -> 0.82)
    const tChoc = segmentProgress(p, 0.6, 0.74);
    if (chocolatesRef.current) {
      chocolatesRef.current.position.set(
        THREE.MathUtils.lerp(-1.35, -0.96, tChoc),
        THREE.MathUtils.lerp(3.0, -0.24, tChoc),
        THREE.MathUtils.lerp(0.85, 0.52, tChoc)
      );
      chocolatesRef.current.rotation.set(
        THREE.MathUtils.lerp(0.25, 0, tChoc),
        THREE.MathUtils.lerp(-0.6, 0.08, tChoc),
        0
      );
      chocolatesRef.current.scale.setScalar(THREE.MathUtils.lerp(0.7, 1.0, tChoc));
    }

    const tCard = segmentProgress(p, 0.68, 0.82);
    if (cardRef.current) {
      cardRef.current.position.set(
        THREE.MathUtils.lerp(0.4, 0.06, tCard),
        THREE.MathUtils.lerp(2.7, -0.02, tCard),
        THREE.MathUtils.lerp(1.35, 0.62, tCard)
      );
      cardRef.current.rotation.set(
        THREE.MathUtils.lerp(0.5, 0.14, tCard),
        THREE.MathUtils.lerp(-0.4, -0.08, tCard),
        THREE.MathUtils.lerp(0.15, 0.02, tCard)
      );
      cardRef.current.scale.setScalar(THREE.MathUtils.lerp(0.75, 1.0, tCard));
    }

    // 5. Completed Gift — Satin Ribbon & Bow + Final Camera Orbit (0.80 -> 1.00)
    const tFinal = segmentProgress(p, 0.8, 0.98);
    if (ribbonRef.current) {
      ribbonRef.current.position.y = THREE.MathUtils.lerp(1.2, 0, tFinal);
      ribbonRef.current.scale.setScalar(THREE.MathUtils.lerp(0.001, 1.0, tFinal));
    }

    // Camera glides smoothly from close editorial framing to grand completed composition
    const baseOffsetX = isMobile ? 0 : -0.75;
    const camX = THREE.MathUtils.lerp(baseOffsetX - 0.15, isMobile ? 0.35 : -0.35, tFinal);
    const camY = THREE.MathUtils.lerp(isMobile ? 3.2 : 2.75, isMobile ? 3.45 : 2.95, tFinal);
    const camZ = THREE.MathUtils.lerp(isMobile ? 5.6 : 4.55, isMobile ? 5.85 : 4.65, tFinal);

    camera.position.set(camX, camY, camZ);
    camera.lookAt(isMobile ? 0 : -0.45, -0.05, 0);

    // Subtle whole-box framing rotation
    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(-0.18, 0.24, p);
    }
  });

  return (
    <group ref={rootRef} position={[isMobile ? 0 : 0.65, -0.1, 0]}>
      {/* Visual Anchor: Large Matte Obsidian Gift Box */}
      <LuxuryGiftBox3D />

      {/* Chapter 01: Fragrance */}
      <group ref={perfumeRef} position={[-1.25, 3.1, -0.9]}>
        <PerfumeBottle3D />
      </group>

      {/* Chapter 02: Accessories (Watch + Chain Bracelet) */}
      <group ref={watchRef} position={[0.55, 3.2, -0.95]}>
        <LuxuryWatch3D />
      </group>
      <group ref={braceletRef} position={[0.65, 2.9, 0.45]}>
        <GoldChainBracelet3D />
      </group>

      {/* Chapter 03: Botanical Flowers */}
      <group ref={flowersRef} position={[1.45, 3.2, -0.4]}>
        <BotanicalFlowers3D />
      </group>

      {/* Chapter 04: Chocolates & Personalised Card */}
      <group ref={chocolatesRef} position={[-1.35, 3.0, 0.85]}>
        <ArtisanalChocolates3D />
      </group>
      <group ref={cardRef} position={[0.4, 2.7, 1.35]}>
        <PersonalisedCard3D />
      </group>

      {/* Chapter 05: Satin Ribbon & Bow */}
      <group ref={ribbonRef} scale={0.001}>
        <SatinRibbon3D />
      </group>
    </group>
  );
}
