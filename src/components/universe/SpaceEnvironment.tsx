"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import GalaxyShader from "./GalaxyShader";

interface SpaceEnvironmentProps {
  reducedMotion: boolean;
  isTablet: boolean;
}

export default function SpaceEnvironment({
  reducedMotion,
  isTablet,
}: SpaceEnvironmentProps) {
  const starsRef = useRef<THREE.Points>(null);
  const dustRef = useRef<THREE.Points>(null);

  const starCount = isTablet ? 280 : 560;
  const starPositions = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      // Positioned outside the left panoramic window (x < -5.5)
      pos[i * 3] = -5.8 - (s1 - Math.floor(s1)) * 10;
      pos[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.1) * 12;
      pos[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 20;
    }
    return pos;
  }, [starCount]);

  // Gentle floating dust motes inside the warm room & window moonbeam
  const dustCount = isTablet ? 45 : 95;
  const dustPositions = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const s1 = Math.sin(i * 45.164) * 43758.5453;
      const s2 = Math.sin(i * 93.989) * 43758.5453;
      const s3 = Math.sin(i * 19.123) * 43758.5453;
      pos[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 7.2;
      pos[i * 3 + 1] = 0.35 + (s2 - Math.floor(s2)) * 3.1;
      pos[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 7.2;
    }
    return pos;
  }, [dustCount]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (starsRef.current) {
      starsRef.current.rotation.x += delta * 0.0025;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y = Math.sin(t * 0.06) * 0.05;
      dustRef.current.position.y = Math.sin(t * 0.25) * 0.04;
    }
  });

  return (
    <group>
      <color attach="background" args={["#0D1124"]} />
      <fog attach="fog" args={["#121730", 14, 34]} />

      {/* Hybrid Warm Interior + Cool Night Window Reflections */}
      <Environment resolution={256}>
        <group>
          {/* Cool galaxy/moonlight from the left panoramic window */}
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#93C5FD"
            scale={[8, 4.5, 1]}
            position={[-6, 2.2, -0.8]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Warm amber lamp & cove bounce from interior */}
          <Lightformer
            form="circle"
            intensity={2.2}
            color="#FDBA74"
            scale={[5, 5, 1]}
            position={[0, 3.8, -0.5]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Soft dusty-pink accent */}
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#F0A6CA"
            scale={[5, 2.5, 1]}
            position={[3.5, 1.8, -3.5]}
            rotation={[0, -Math.PI / 4, 0]}
          />
        </group>
      </Environment>

      {/* Warm + Cool Balanced Ambient Hemisphere */}
      <hemisphereLight args={["#E2D9F8", "#2B213A", 0.95]} />

      {/* Cool moonlight / galaxy beam entering from the LEFT window */}
      <directionalLight
        position={[-6.2, 3.6, -0.8]}
        intensity={1.45}
        color="#A5C8FF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0005}
      />

      {/* Warm overhead architectural cove fill */}
      <pointLight
        position={[0.2, 3.65, -0.2]}
        intensity={2.2}
        distance={13}
        decay={1.6}
        color="#FDE2C4"
      />

      {/* Soft lavender indirect bounce */}
      <pointLight
        position={[-1.4, 2.6, 1.5]}
        intensity={1.6}
        distance={11}
        decay={1.7}
        color="#C4B5FD"
      />

      {/* Dreamy Animated Galaxy outside the LEFT panoramic window */}
      <GalaxyShader
        position={[-9.5, 2.2, -1.0]}
        rotation={[0, Math.PI / 2, 0]}
        args={[22, 12]}
        intensity={1.15}
        reducedMotion={reducedMotion}
      />

      {/* Distant Ringed Planet outside the left window */}
      <group position={[-7.8, 2.65, -3.0]} rotation={[0.22, 0.35, -0.18]}>
        <mesh>
          <sphereGeometry args={[0.72, 28, 28]} />
          <meshStandardMaterial
            color="#8B78C4"
            emissive="#4C3A85"
            emissiveIntensity={0.45}
            roughness={0.65}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.35, 0.15, 0]}>
          <ringGeometry args={[0.98, 1.48, 48]} />
          <meshBasicMaterial
            color="#F0A6CA"
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Exterior Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          color="#FAF3E8"
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* Subtle Warm Dust Motes inside the Room */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.024}
          color="#FDE68A"
          transparent
          opacity={0.42}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
