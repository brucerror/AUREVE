"use client";

import React, { Suspense } from "react";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

interface StudioLightingProps {
  enableShadows?: boolean;
}

function FallbackStudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 0]}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#F5DFB8"
          scale={[10, 4, 1]}
          position={[0, 6, -2]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#B8C4C4"
          scale={[2, 8, 1]}
          position={[-6, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#D4AF72"
          scale={[2, 8, 1]}
          position={[6, 2, 1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </group>
    </Environment>
  );
}

export function StudioLighting({ enableShadows = true }: StudioLightingProps) {
  return (
    <>
      <color attach="background" args={["#1C0B12"]} />
      <fog attach="fog" args={["#1C0B12", 9, 20]} />

      {/* Controlled low-key studio ambient */}
      <ambientLight intensity={0.22} color="#EDE5D8" />

      {/* Warm Champagne Key Light */}
      <directionalLight
        position={[4.5, 6.8, 4.2]}
        intensity={2.35}
        color="#F8E4C0"
        castShadow={enableShadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />

      {/* Cool Forest-Slate Fill Light (gender-neutral depth) */}
      <directionalLight position={[-5, 3, -2]} intensity={0.85} color="#789292" />

      {/* Controlled Warm Rim Light for Glass & Gold Specular Edge */}
      <spotLight
        position={[0, 5.5, -5.5]}
        angle={0.5}
        penumbra={0.85}
        intensity={2.8}
        color="#E5C58A"
      />

      {/* Real Poly Haven CC0 Studio HDRI with Safe Fallback */}
      <Suspense fallback={<FallbackStudioEnvironment />}>
        <Environment files="/hdri/studio_small_08_1k.hdr" environmentIntensity={0.82} />
      </Suspense>

      {/* Grounded Soft Contact Shadows */}
      <ContactShadows
        position={[0, -0.52, 0]}
        opacity={0.68}
        scale={10}
        blur={2.1}
        far={3.5}
        resolution={enableShadows ? 512 : 256}
        frames={1}
        color="#020203"
      />
    </>
  );
}
