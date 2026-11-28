"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { CAMERA_PRESETS, UniverseTarget } from "./types";

interface InteractionManagerProps {
  activeTarget: UniverseTarget;
  reducedMotion: boolean;
}

export default function InteractionManager({
  activeTarget,
  reducedMotion,
}: InteractionManagerProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const isAnimating = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.position));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.target));

  useEffect(() => {
    const preset = CAMERA_PRESETS[activeTarget] ?? CAMERA_PRESETS.overview;
    desiredPos.current.set(...preset.position);
    desiredTarget.current.set(...preset.target);

    if (reducedMotion) {
      camera.position.copy(desiredPos.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget.current);
        controlsRef.current.update();
      }
      isAnimating.current = false;
    } else {
      isAnimating.current = true;
    }
  }, [activeTarget, camera, reducedMotion]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;

    const alpha = Math.min(1, delta * 3.5);
    camera.position.lerp(desiredPos.current, alpha);
    controlsRef.current.target.lerp(desiredTarget.current, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.03 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
    ) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping={!reducedMotion}
      dampingFactor={0.07}
      minDistance={2.2}
      maxDistance={10.5}
      minPolarAngle={Math.PI * 0.22}
      maxPolarAngle={Math.PI * 0.48}
      minAzimuthAngle={-Math.PI * 0.42}
      maxAzimuthAngle={Math.PI * 0.42}
      onStart={() => {
        // Stop auto-glide immediately if the user grabs the camera
        isAnimating.current = false;
      }}
    />
  );
}
