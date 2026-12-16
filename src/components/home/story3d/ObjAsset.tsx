"use client";

import React, { Component, Suspense, useMemo } from "react";
import * as THREE from "three";
import { useLoader } from "@react-three/fiber";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";

interface ObjAssetProps {
  url: string;
  targetSize: number;
  rotationOffset?: [number, number, number];
  positionOffset?: [number, number, number];
  color?: string;
  metalness?: number;
  roughness?: number;
  fallback?: React.ReactNode;
}

class ObjErrorBoundary extends Component<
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

function ObjInner({
  url,
  targetSize,
  rotationOffset = [0, 0, 0],
  positionOffset = [0, 0, 0],
  color = "#E5C58A",
  metalness = 0.96,
  roughness = 0.16,
}: Omit<ObjAssetProps, "fallback">) {
  const obj = useLoader(OBJLoader, url);

  const normalized = useMemo(() => {
    const clone = obj.clone(true);
    const goldMat = new THREE.MeshStandardMaterial({
      color,
      metalness,
      roughness,
      envMapIntensity: 1.35,
      side: THREE.DoubleSide,
    });

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (!mesh.geometry.attributes.normal) {
          mesh.geometry.computeVertexNormals();
        }
        mesh.material = goldMat;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    if (!Number.isFinite(maxDim) || maxDim <= 0) {
      return null;
    }
    const scale = targetSize / maxDim;

    return {
      clone,
      scale,
      offsetX: -center.x * scale,
      offsetY: -box.min.y * scale,
      offsetZ: -center.z * scale,
    };
  }, [obj, targetSize, color, metalness, roughness]);

  if (!normalized) {
    return null;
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

export function ObjAsset({ fallback = null, ...props }: ObjAssetProps) {
  return (
    <ObjErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <ObjInner {...props} />
      </Suspense>
    </ObjErrorBoundary>
  );
}
