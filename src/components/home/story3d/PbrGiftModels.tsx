"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import { GlbAsset } from "./GlbAsset";

/**
 * Procedural micro-grain leatherette / linen bump & roughness texture for rigid gift box.
 */
function useBoxGrainTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 6500; i++) {
        const v = 105 + Math.floor(Math.random() * 48);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 1);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 6);
    return tex;
  }, []);
}

/**
 * Procedural cocoa-powder micro-roughness texture for matte truffles.
 */
function useCocoaDustTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#2E1911";
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 5000; i++) {
        const shade = 25 + Math.floor(Math.random() * 35);
        ctx.fillStyle = `rgb(${shade + 14},${shade},${Math.max(8, shade - 8)})`;
        ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

/**
 * Embossed obsidian & gold perfume plaque texture.
 */
function usePerfumeLabelTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 384;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#100F14";
      ctx.fillRect(0, 0, 512, 384);

      ctx.strokeStyle = "#D4AF72";
      ctx.lineWidth = 6;
      ctx.strokeRect(18, 18, 476, 348);

      ctx.fillStyle = "#F5EFE6";
      ctx.font = "600 44px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("AUREVÉ", 256, 155);

      ctx.fillStyle = "#D4AF72";
      ctx.font = "500 18px sans-serif";
      ctx.fillText("O U D   &   W H I T E   T E A", 256, 222);

      ctx.fillStyle = "#B8AFA3";
      ctx.font = "400 15px sans-serif";
      ctx.fillText("EAU DE PARFUM · 50 ML", 256, 285);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);
}

function useGreetingCardTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#F5EFE6";
      ctx.fillRect(0, 0, 768, 512);

      for (let i = 0; i < 2800; i++) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(22,20,26,0.018)" : "rgba(212,175,114,0.025)";
        ctx.fillRect(Math.random() * 768, Math.random() * 512, 2, 2);
      }

      ctx.strokeStyle = "#D4AF72";
      ctx.lineWidth = 3;
      ctx.strokeRect(26, 26, 716, 460);

      ctx.fillStyle = "#16141A";
      ctx.font = "italic 34px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("For every quiet moment", 384, 185);
      ctx.fillText("worth celebrating —", 384, 240);
      ctx.fillText("thoughtfully yours.", 384, 295);

      ctx.fillStyle = "#A88449";
      ctx.font = "600 18px Georgia, serif";
      ctx.fillText("A U R E V É", 384, 412);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);
}

export function LuxuryGiftBox3D({
  lidGroupRef,
}: {
  lidGroupRef?: React.RefObject<THREE.Group | null>;
}) {
  const grainTex = useBoxGrainTexture();

  return (
    <group>
      {/* Box Base Floor */}
      <mesh position={[0, -0.44, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.4, 0.14, 2.5]} />
        <meshStandardMaterial
          color="#240B14"
          roughness={0.68}
          metalness={0.08}
          bumpMap={grainTex}
          bumpScale={0.006}
        />
      </mesh>

      {/* Recessed Velvet Interior Cushion Tray */}
      <mesh position={[0, -0.34, 0]} receiveShadow>
        <boxGeometry args={[3.18, 0.08, 2.28]} />
        <meshPhysicalMaterial
          color="#42121F"
          roughness={0.94}
          sheen={0.45}
          sheenColor="#721D35"
          bumpMap={grainTex}
          bumpScale={0.004}
        />
      </mesh>

      {/* Four Matte Black Cherry Rigid Walls */}
      <mesh position={[0, -0.02, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.72, 0.1]} />
        <meshStandardMaterial
          color="#2E0E1A"
          roughness={0.64}
          metalness={0.1}
          bumpMap={grainTex}
          bumpScale={0.006}
        />
      </mesh>
      <mesh position={[0, -0.02, 1.2]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.72, 0.1]} />
        <meshStandardMaterial
          color="#2E0E1A"
          roughness={0.64}
          metalness={0.1}
          bumpMap={grainTex}
          bumpScale={0.006}
        />
      </mesh>
      <mesh position={[-1.65, -0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.1, 0.72, 2.3]} />
        <meshStandardMaterial
          color="#2E0E1A"
          roughness={0.64}
          metalness={0.1}
          bumpMap={grainTex}
          bumpScale={0.006}
        />
      </mesh>
      <mesh position={[1.65, -0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.1, 0.72, 2.3]} />
        <meshStandardMaterial
          color="#2E0E1A"
          roughness={0.64}
          metalness={0.1}
          bumpMap={grainTex}
          bumpScale={0.006}
        />
      </mesh>

      {/* Champagne Gold Inner Trim Lip */}
      <mesh position={[0, 0.34, -1.16]}>
        <boxGeometry args={[3.22, 0.025, 0.025]} />
        <meshStandardMaterial color="#D4AF72" metalness={0.94} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.34, 1.16]}>
        <boxGeometry args={[3.22, 0.025, 0.025]} />
        <meshStandardMaterial color="#D4AF72" metalness={0.94} roughness={0.2} />
      </mesh>
      <mesh position={[-1.6, 0.34, 0]}>
        <boxGeometry args={[0.025, 0.025, 2.32]} />
        <meshStandardMaterial color="#D4AF72" metalness={0.94} roughness={0.2} />
      </mesh>
      <mesh position={[1.6, 0.34, 0]}>
        <boxGeometry args={[0.025, 0.025, 2.32]} />
        <meshStandardMaterial color="#D4AF72" metalness={0.94} roughness={0.2} />
      </mesh>

      {/* Velvet Compartment Dividers */}
      <mesh position={[-0.45, -0.22, 0]} receiveShadow>
        <boxGeometry args={[0.03, 0.16, 2.24]} />
        <meshStandardMaterial color="#1E1B26" roughness={0.92} />
      </mesh>
      <mesh position={[0.55, -0.22, 0]} receiveShadow>
        <boxGeometry args={[0.03, 0.16, 2.24]} />
        <meshStandardMaterial color="#1E1B26" roughness={0.92} />
      </mesh>

      {/* Optional Hinged Lid (used in Hero3DCanvas) */}
      {lidGroupRef && (
        <group ref={lidGroupRef} position={[0, 0.35, -1.25]}>
          <mesh position={[0, 0.06, 1.25]} castShadow>
            <boxGeometry args={[3.5, 0.12, 2.6]} />
            <meshStandardMaterial
              color="#111016"
              roughness={0.6}
              metalness={0.12}
              bumpMap={grainTex}
              bumpScale={0.006}
            />
          </mesh>
          <mesh position={[0, 0.125, 1.25]}>
            <boxGeometry args={[3.52, 0.015, 0.18]} />
            <meshStandardMaterial color="#D4AF72" metalness={0.88} roughness={0.24} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/**
 * Fallback sculpted crystal perfume decanter (rendered if GLB is still loading).
 */
function SculptedPerfumeFallback() {
  const labelTex = usePerfumeLabelTexture();

  const decanterGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 0.24;
    const h = 0.34;
    const c = 0.045; // chamfered corners
    shape.moveTo(-w + c, -h);
    shape.lineTo(w - c, -h);
    shape.lineTo(w, -h + c);
    shape.lineTo(w, h - c);
    shape.lineTo(w - c, h);
    shape.lineTo(-w + c, h);
    shape.lineTo(-w, h - c);
    shape.lineTo(-w, -h + c);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 4,
    });
    geo.center();
    return geo;
  }, []);

  return (
    <group>
      {/* Heavy Chamfered Crystal Flacon */}
      <mesh geometry={decanterGeo} position={[0, 0.16, 0]} castShadow>
        <meshPhysicalMaterial
          color="#F7E8D0"
          transmission={0.94}
          opacity={1}
          transparent
          roughness={0.04}
          ior={1.52}
          thickness={1.1}
          attenuationColor="#C88A38"
          attenuationDistance={0.9}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </mesh>

      {/* Internal Curved Amber Parfum Liquid */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.42, 0.46, 0.18]} />
        <meshPhysicalMaterial
          color="#B56E22"
          transmission={0.55}
          transparent
          roughness={0.1}
          ior={1.36}
          thickness={0.4}
        />
      </mesh>

      {/* Glass Atomizer Dip-Tube */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.54, 12]} />
        <meshPhysicalMaterial color="#FFFFFF" transmission={0.85} transparent roughness={0.08} />
      </mesh>

      {/* Embossed Front Label Plaque */}
      <mesh position={[0, 0.17, 0.148]}>
        <planeGeometry args={[0.31, 0.23]} />
        <meshStandardMaterial map={labelTex} roughness={0.42} metalness={0.3} />
      </mesh>

      {/* Ribbed Champagne Gold Collar */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.088, 0.11, 32]} />
        <meshStandardMaterial color="#D4AF72" metalness={0.95} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.59, 0]}>
        <torusGeometry args={[0.08, 0.009, 12, 32]} />
        <meshStandardMaterial color="#E5C58A" metalness={0.96} roughness={0.16} />
      </mesh>

      {/* Weighted Octagonal Brushed-Brass Cap */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.135, 0.14, 0.22, 8]} />
        <meshStandardMaterial color="#D4AF72" metalness={0.93} roughness={0.24} />
      </mesh>
    </group>
  );
}

/**
 * Genuine Atelier Perfume GLB (extracted from ASSETS/Perfume 3d.zip).
 */
export function PerfumeBottle3D() {
  return (
    <GlbAsset
      url="/models/library/atelier-perfume.glb"
      targetSize={0.86}
      positionOffset={[0, -0.04, 0]}
      rotationOffset={[0, 0.25, 0]}
      envMapIntensity={1.35}
      fallback={<SculptedPerfumeFallback />}
    />
  );
}

/**
 * Genuine Valmont_Chronograph.glb (from ASSETS/Watch 3d.zip, scenes[1]) resting on velvet cushion.
 */
export function LuxuryWatch3D() {
  return (
    <group>
      {/* Velvet Watch Pillow */}
      <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.16, 0.58]} />
        <meshPhysicalMaterial color="#1B1823" roughness={0.94} sheen={0.5} sheenColor="#3B354B" />
      </mesh>

      {/* Genuine GLB Luxury Chronograph Watch from ASSETS */}
      <GlbAsset
        url="/models/library/valmont-chronograph.glb"
        targetSize={0.74}
        positionOffset={[0, 0.02, 0]}
        rotationOffset={[-0.18, 0.22, 0]}
        hideMeshPattern={/Studio_Charcoal_Cyclorama|Display_Base/i}
      />
    </group>
  );
}

/**
 * Genuine bracelet-3d.glb (converted from ASSETS/bracelet 3d.obj) shaded in 18k Champagne Gold.
 */
export function GoldChainBracelet3D() {
  return (
    <GlbAsset
      url="/models/library/bracelet-3d.glb"
      targetSize={0.62}
      positionOffset={[0, 0.04, 0]}
      rotationOffset={[0.35, 0.2, 0]}
      envMapIntensity={1.35}
    />
  );
}

/**
 * Genuine KhronosGroup GlassVaseFlowers.glb botanical arrangement.
 */
export function BotanicalFlowers3D() {
  return (
    <group>
      <GlbAsset
        url="/models/glass-vase-flowers.glb"
        targetSize={0.95}
        positionOffset={[0, -0.08, 0]}
        rotationOffset={[0.05, -0.35, 0]}
      />
    </group>
  );
}

/**
 * Varied Artisanal Chocolates: Fluted Gold-Leaf Domes, Square Drizzle Pralines & Cocoa-Dusted Truffles.
 */
export function ArtisanalChocolates3D() {
  const cocoaTex = useCocoaDustTexture();

  const flutedDomeGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.072, 0),
      new THREE.Vector2(0.078, 0.03),
      new THREE.Vector2(0.062, 0.08),
      new THREE.Vector2(0.025, 0.105),
      new THREE.Vector2(0, 0.11),
    ];
    return new THREE.LatheGeometry(pts, 12);
  }, []);

  const squarePralineGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const s = 0.055;
    shape.moveTo(-s, -s);
    shape.lineTo(s, -s);
    shape.lineTo(s, s);
    shape.lineTo(-s, s);
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.014,
      bevelSegments: 3,
    });
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);

  return (
    <group>
      {/* Matte Obsidian Praline Presentation Tray */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.76, 0.09, 0.52]} />
        <meshStandardMaterial color="#141219" roughness={0.55} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0.048, 0]}>
        <boxGeometry args={[0.72, 0.01, 0.48]} />
        <meshStandardMaterial color="#D4AF72" metalness={0.92} roughness={0.24} />
      </mesh>

      {/* Row 1 Left & Row 2 Right: Fluted Dark Couverture Domes with Gold Leaf */}
      {[
        [-0.21, -0.11],
        [0.21, 0.11],
      ].map(([px, pz], idx) => (
        <group key={`dome-${idx}`} position={[px, 0.055, pz]}>
          <mesh geometry={flutedDomeGeo} castShadow>
            <meshPhysicalMaterial
              color="#22120C"
              roughness={0.2}
              clearcoat={0.55}
              clearcoatRoughness={0.18}
            />
          </mesh>
          <mesh position={[0.01, 0.112, 0]} rotation={[0.2, idx, 0.1]}>
            <boxGeometry args={[0.03, 0.007, 0.026]} />
            <meshStandardMaterial color="#E5C58A" metalness={0.96} roughness={0.15} />
          </mesh>
        </group>
      ))}

      {/* Row 1 Center & Row 2 Left: Beveled Square Milk/Dark Ganache Pralines with Drizzle */}
      {[
        [0, -0.11],
        [-0.21, 0.11],
      ].map(([px, pz], idx) => (
        <group key={`sq-${idx}`} position={[px, 0.06, pz]}>
          <mesh geometry={squarePralineGeo} castShadow>
            <meshPhysicalMaterial
              color="#4A2A1A"
              roughness={0.28}
              clearcoat={0.35}
              clearcoatRoughness={0.25}
            />
          </mesh>
          {/* Caramel/Milk-Chocolate Drizzle Lines */}
          {[-0.025, 0, 0.025].map((dz, lIdx) => (
            <mesh key={lIdx} position={[0, 0.072, dz]} rotation={[0, 0.25, 0]}>
              <boxGeometry args={[0.11, 0.008, 0.008]} />
              <meshStandardMaterial color="#C89B62" roughness={0.32} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Row 1 Right & Row 2 Center: Matte Cocoa-Dusted Truffles */}
      {[
        [0.21, -0.11],
        [0, 0.11],
      ].map(([px, pz], idx) => (
        <mesh key={`truf-${idx}`} position={[px, 0.11, pz]} scale={[1.05, 0.88, 1]} castShadow>
          <dodecahedronGeometry args={[0.068, 2]} />
          <meshStandardMaterial
            map={cocoaTex}
            bumpMap={cocoaTex}
            bumpScale={0.015}
            roughness={0.92}
            metalness={0.02}
          />
        </mesh>
      ))}
    </group>
  );
}

export function PersonalisedCard3D() {
  const cardTexture = useGreetingCardTexture();

  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.018, 0.62]} />
        <meshStandardMaterial color="#EDE5D8" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.9, 0.6]} />
        <meshStandardMaterial map={cardTexture} roughness={0.86} />
      </mesh>
      <mesh position={[0.31, 0.018, 0.18]} castShadow>
        <cylinderGeometry args={[0.068, 0.074, 0.018, 24]} />
        <meshStandardMaterial color="#D4AF72" metalness={0.9} roughness={0.24} />
      </mesh>
    </group>
  );
}

/**
 * Folded Champagne Satin Ribbon & Sculpted Multi-Loop Bow.
 */
export function SatinRibbon3D() {
  const leftTailGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.08, 1.26),
      new THREE.Vector3(-0.18, -0.08, 1.3),
      new THREE.Vector3(-0.28, -0.34, 1.32),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.026, 8, false);
  }, []);

  const rightTailGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.08, 1.26),
      new THREE.Vector3(0.18, -0.08, 1.3),
      new THREE.Vector3(0.28, -0.34, 1.32),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.026, 8, false);
  }, []);

  return (
    <group>
      {/* Champagne Satin Ribbon Bands Around Outer Box */}
      <mesh position={[0, -0.02, 0]}>
        <boxGeometry args={[3.44, 0.16, 0.22]} />
        <meshPhysicalMaterial
          color="#D4AF72"
          roughness={0.28}
          metalness={0.26}
          sheen={1.0}
          sheenColor="#F4E7CE"
          sheenRoughness={0.35}
        />
      </mesh>
      <mesh position={[0, -0.02, 0]}>
        <boxGeometry args={[0.22, 0.16, 2.54]} />
        <meshPhysicalMaterial
          color="#D4AF72"
          roughness={0.28}
          metalness={0.26}
          sheen={1.0}
          sheenColor="#F4E7CE"
          sheenRoughness={0.35}
        />
      </mesh>

      {/* Draped Ribbon Tails */}
      <mesh geometry={leftTailGeo} scale={[1.3, 1, 0.45]}>
        <meshPhysicalMaterial color="#D4AF72" roughness={0.28} sheen={1.0} sheenColor="#F4E7CE" />
      </mesh>
      <mesh geometry={rightTailGeo} scale={[1.3, 1, 0.45]}>
        <meshPhysicalMaterial color="#D4AF72" roughness={0.28} sheen={1.0} sheenColor="#F4E7CE" />
      </mesh>

      {/* Sculpted Double-Loop Satin Bow on Front Rim */}
      <group position={[0, 0.1, 1.26]}>
        <mesh position={[-0.16, 0.04, 0]} rotation={[0.22, 0.32, 0.35]} scale={[1.5, 0.78, 0.62]}>
          <torusGeometry args={[0.095, 0.032, 16, 32]} />
          <meshPhysicalMaterial color="#E5C58A" roughness={0.26} metalness={0.28} sheen={1.0} />
        </mesh>
        <mesh position={[0.16, 0.04, 0]} rotation={[0.22, -0.32, -0.35]} scale={[1.5, 0.78, 0.62]}>
          <torusGeometry args={[0.095, 0.032, 16, 32]} />
          <meshPhysicalMaterial color="#E5C58A" roughness={0.26} metalness={0.28} sheen={1.0} />
        </mesh>
        <mesh position={[0, 0.03, 0.03]}>
          <sphereGeometry args={[0.056, 16, 16]} />
          <meshPhysicalMaterial color="#D4AF72" roughness={0.28} metalness={0.32} sheen={0.9} />
        </mesh>
      </group>
    </group>
  );
}
