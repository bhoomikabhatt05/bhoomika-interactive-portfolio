"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SpaceEnvironmentProps {
  reducedMotion: boolean;
  isTablet: boolean;
}

export default function SpaceEnvironment({
  reducedMotion,
  isTablet,
}: SpaceEnvironmentProps) {
  const starsRef = useRef<THREE.Points>(null);
  const planetRef = useRef<THREE.Group>(null);

  const starCount = isTablet ? 420 : 850;

  const starPositions = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      // Deterministic pseudo-random distribution for consistent SSR/CSR
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      const radius = 14 + rx * 28;
      const theta = ry * Math.PI * 2;
      const phi = Math.acos(2 * rz - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, [starCount]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.012;
    }
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <group>
      {/* Cosmic background & depth fog */}
      <color attach="background" args={["#100D20"]} />
      <fog attach="fog" args={["#100D20", 12, 34]} />

      {/* Atmospheric lighting */}
      <ambientLight intensity={0.45} color="#B69AFF" />
      <directionalLight
        position={[5, 7, 5]}
        intensity={1.35}
        color="#F5F1FA"
      />
      <pointLight position={[-4, 3.2, -2]} intensity={2.2} distance={14} color="#B69AFF" />
      <pointLight position={[4, 2.5, -1.5]} intensity={1.8} distance={14} color="#E7A9D2" />
      <pointLight position={[0, 1.2, 3]} intensity={1.4} distance={10} color="#7552B8" />

      {/* Subtle starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          color="#F5F1FA"
          transparent
          opacity={0.72}
          sizeAttenuation
        />
      </points>

      {/* Distant ringed planet visible through the panoramic window */}
      <group ref={planetRef} position={[0, 2.8, -15]}>
        <mesh>
          <sphereGeometry args={[3.1, 36, 36]} />
          <meshStandardMaterial
            color="#21153A"
            emissive="#7552B8"
            emissiveIntensity={0.28}
            roughness={0.72}
            metalness={0.18}
          />
        </mesh>

        {/* Atmospheric rim halo */}
        <mesh scale={1.06}>
          <sphereGeometry args={[3.1, 32, 32]} />
          <meshBasicMaterial
            color="#B69AFF"
            transparent
            opacity={0.09}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Planetary ring */}
        <mesh rotation={[Math.PI * 0.42, 0.2, 0.15]}>
          <ringGeometry args={[4.1, 5.7, 64]} />
          <meshBasicMaterial
            color="#E7A9D2"
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Secondary distant moonlet */}
      <mesh position={[-8.5, 4.6, -18]}>
        <sphereGeometry args={[0.85, 24, 24]} />
        <meshStandardMaterial
          color="#7552B8"
          emissive="#B69AFF"
          emissiveIntensity={0.35}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}
