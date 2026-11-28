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

  const starCount = isTablet ? 300 : 600;
  const starPositions = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      pos[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 26;
      pos[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.1) * 14;
      pos[i * 3 + 2] = -5.4 - (s3 - Math.floor(s3)) * 12;
    }
    return pos;
  }, [starCount]);

  useFrame((_, delta) => {
    if (!reducedMotion && starsRef.current) {
      starsRef.current.rotation.z += delta * 0.003;
    }
  });

  return (
    <group>
      <color attach="background" args={["#0B1020"]} />
      <fog attach="fog" args={["#10172E", 12, 30]} />

      {/* Warm Anime-Night Interior Reflections */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="circle"
            intensity={1.8}
            color="#B8A9E8"
            scale={[5, 5, 1]}
            position={[0, 4, -0.5]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#93C5FD"
            scale={[7, 3.5, 1]}
            position={[0, 1.8, -5]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#FDBA74"
            scale={[4, 2.2, 1]}
            position={[-4, 1.2, 0]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#F0A6CA"
            scale={[4, 2.2, 1]}
            position={[4, 1.2, 0]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>

      {/* Balanced Warm Anime Night-Room Lighting */}
      <hemisphereLight args={["#D8CFF5", "#241D36", 0.85]} />

      {/* Cool moonlight / galaxy glow entering through the night window */}
      <directionalLight
        position={[0, 3.4, -4.6]}
        intensity={1.35}
        color="#A5C8FF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />

      {/* Soft lavender overhead fill */}
      <pointLight
        position={[0, 3.6, -0.4]}
        intensity={2.4}
        distance={12}
        decay={1.8}
        color="#B8A9E8"
      />

      {/* Warm peach/amber interior fill so wood & fabric feel cozy */}
      <pointLight
        position={[0, 2.2, 2.3]}
        intensity={1.9}
        distance={13}
        decay={1.5}
        color="#FDE2C4"
      />

      {/* Dreamy Galaxy Night Sky outside the window */}
      <GalaxyShader
        position={[0, 2.1, -9.2]}
        args={[20, 11]}
        intensity={1.1}
        reducedMotion={reducedMotion}
      />

      {/* Twinkling Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#FAF3E8"
          transparent
          opacity={0.88}
          sizeAttenuation
        />
      </points>

      {/* Dreamy Ringed Planet & Crescent Moon outside the window */}
      <group position={[2.2, 2.4, -6.8]}>
        <mesh>
          <sphereGeometry args={[0.52, 36, 36]} />
          <meshStandardMaterial
            color="#6E5AA6"
            emissive="#8B76C9"
            emissiveIntensity={0.25}
            roughness={0.65}
          />
        </mesh>
        <mesh scale={1.08}>
          <sphereGeometry args={[0.52, 28, 28]} />
          <meshBasicMaterial
            color="#F0A6CA"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>
        <mesh rotation={[Math.PI * 0.42, 0.25, 0.12]}>
          <ringGeometry args={[0.74, 1.02, 48]} />
          <meshBasicMaterial
            color="#FDBA74"
            transparent
            opacity={0.32}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
