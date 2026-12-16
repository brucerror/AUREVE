"use client";

import React, { Component, Suspense, useMemo } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";

interface GlbAssetProps {
  url: string;
  targetSize: number;
  rotationOffset?: [number, number, number];
  positionOffset?: [number, number, number];
  hideMeshPattern?: RegExp;
  envMapIntensity?: number;
}

class GlbErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GlbInner({
  url,
  targetSize,
  rotationOffset = [0, 0, 0],
  positionOffset = [0, 0, 0],
  hideMeshPattern,
  envMapIntensity = 1.15,
}: GlbAssetProps) {
  const gltf = useGLTF(url);

  const normalized = useMemo(() => {
    const candidateScenes = [gltf.scene, ...(gltf.scenes || [])].filter(Boolean);
    let sourceScene: THREE.Group | THREE.Scene = gltf.scene;
    for (const s of candidateScenes) {
      let meshCount = 0;
      s.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) meshCount++;
      });
      if (meshCount > 0) {
        sourceScene = s;
        break;
      }
    }

    const clone = sourceScene.clone(true);

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (hideMeshPattern && hideMeshPattern.test(mesh.name)) {
          mesh.visible = false;
          return;
        }
        const pos = mesh.geometry?.attributes?.position;
        if (pos) {
          for (let i = 0; i < pos.count; i++) {
            if (
              !Number.isFinite(pos.getX(i)) ||
              !Number.isFinite(pos.getY(i)) ||
              !Number.isFinite(pos.getZ(i))
            ) {
              mesh.visible = false;
              return;
            }
          }
        }
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((mat) => {
          if (mat && "envMapIntensity" in mat) {
            (mat as THREE.MeshStandardMaterial).envMapIntensity = envMapIntensity;
          }
        });
      }
    });

    // Compute bounding box of valid visible meshes
    const box = new THREE.Box3();
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh && child.visible) {
        box.expandByObject(child);
      }
    });
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    if (!Number.isFinite(maxDim) || maxDim <= 0) {
      return null;
    }
    const scale = targetSize / maxDim;

    // Center X/Z and place bottom at Y = 0
    const offsetX = -center.x * scale;
    const offsetY = -box.min.y * scale;
    const offsetZ = -center.z * scale;

    return { clone, scale, offsetX, offsetY, offsetZ };
  }, [gltf.scene, gltf.scenes, targetSize, hideMeshPattern, envMapIntensity]);

  if (!normalized) {
    throw new Error(`Invalid or empty geometry in GLB: ${url}`);
  }

  return (
    <group position={positionOffset} rotation={rotationOffset}>
      <primitive
        object={normalized.clone}
        scale={normalized.scale}
        position={[normalized.offsetX, normalized.offsetY, normalized.offsetZ]}
      />
    </group>
  );
}

export function GlbAsset({
  fallback = null,
  ...props
}: GlbAssetProps & { fallback?: React.ReactNode }) {
  return (
    <GlbErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GlbInner {...props} />
      </Suspense>
    </GlbErrorBoundary>
  );
}

useGLTF.preload("/models/library/atelier-perfume.glb");
useGLTF.preload("/models/library/valmont-chronograph.glb");
useGLTF.preload("/models/library/bracelet-3d.glb");
useGLTF.preload("/models/glass-vase-flowers.glb");
