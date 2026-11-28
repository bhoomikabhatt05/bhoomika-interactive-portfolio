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
  const userInteracted = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.position));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.target));

  useEffect(() => {
    const preset = CAMERA_PRESETS[activeTarget] ?? CAMERA_PRESETS.overview;
    desiredPos.current.set(...preset.position);
    desiredTarget.current.set(...preset.target);
    if (activeTarget === "overview") {
      userInteracted.current = false;
    }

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

  useFrame((state, delta) => {
    if (isAnimating.current && controlsRef.current) {
      const alpha = Math.min(1, delta * 3.5);
      state.camera.position.lerp(desiredPos.current, alpha);
      controlsRef.current.target.lerp(desiredTarget.current, alpha);
      controlsRef.current.update();

      if (
        state.camera.position.distanceTo(desiredPos.current) < 0.03 &&
        controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
      ) {
        isAnimating.current = false;
      }
    } else if (!reducedMotion && !userInteracted.current && activeTarget === "overview" && controlsRef.current) {
      // Subtle anime establishing-shot breathing drift
      const t = state.clock.getElapsedTime();
      const base = CAMERA_PRESETS.overview.position;
      state.camera.position.x = base[0] + Math.sin(t * 0.35) * 0.04;
      state.camera.position.y = base[1] + Math.cos(t * 0.45) * 0.02;
      controlsRef.current.update();
    }

    // Strict inside-room camera bounds for 6.4m x 5.8m room
    state.camera.position.set(
      THREE.MathUtils.clamp(state.camera.position.x, -2.75, 2.85),
      THREE.MathUtils.clamp(state.camera.position.y, 0.7, 2.85),
      THREE.MathUtils.clamp(state.camera.position.z, -2.4, 2.75)
    );
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping={!reducedMotion}
      dampingFactor={0.07}
      minDistance={1.4}
      maxDistance={5.5}
      minPolarAngle={Math.PI * 0.24}
      maxPolarAngle={Math.PI * 0.5}
      minAzimuthAngle={-Math.PI * 0.45}
      maxAzimuthAngle={Math.PI * 0.55}
      onStart={() => {
        isAnimating.current = false;
        userInteracted.current = true;
      }}
    />
  );
}
