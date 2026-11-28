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

  const starCount = isTablet ? 280 : 560;
  const starPositions = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      pos[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 24;
      pos[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.1) * 12;
      pos[i * 3 + 2] = -5.2 - (s3 - Math.floor(s3)) * 10;
    }
    return pos;
  }, [starCount]);

  useFrame((_, delta) => {
    if (!reducedMotion && starsRef.current) {
      starsRef.current.rotation.z += delta * 0.004;
    }
  });

  return (
    <group>
      <color attach="background" args={["#070814"]} />
      <fog attach="fog" args={["#090B1A", 10, 26]} />

      {/* Studio & Interior PBR Environment Map (realistic metallic & glass reflections) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          {/* Overhead violet/indigo skylight reflection */}
          <Lightformer
            form="circle"
            intensity={2.2}
            color="#A855F7"
            scale={[5, 5, 1]}
            position={[0, 4, -1]}
          />
          {/* Blue window reflection */}
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#38BDF8"
            scale={[7, 3.5, 1]}
            position={[0, 1.5, -5]}
          />
          {/* Warm pink accent on left */}
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#F472B6"
            scale={[4, 2, 1]}
            position={[-4, 1, 0]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Cool cyan workstation accent on right */}
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#60A5FA"
            scale={[4, 2, 1]}
            position={[4, 1, 0]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>

      {/* Multi-layered Interior Lighting */}
      <hemisphereLight args={["#C4B5FD", "#1E1B3A", 0.68]} />

      {/* Cool blue light streaming in from the panoramic space window */}
      <directionalLight
        position={[0, 3.4, -4.5]}
        intensity={1.45}
        color="#7DD3FC"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />

      {/* Soft overhead purple/violet fill from the recessed galaxy ceiling */}
      <pointLight
        position={[0, 3.55, -0.5]}
        intensity={2.8}
        distance={11}
        decay={1.8}
        color="#A855F7"
      />

      {/* Warm magenta/pink accent over the bed & lounge */}
      <pointLight
        position={[-2.6, 1.8, 0.4]}
        intensity={2.4}
        distance={8}
        decay={2}
        color="#F472B6"
      />

      {/* Crisp cyan-blue accent at the developer workstation */}
      <pointLight
        position={[2.4, 2.0, 0.2]}
        intensity={2.2}
        distance={7}
        decay={2}
        color="#38BDF8"
      />

      {/* Soft interior room fill so the back wall & folded curtains read clearly */}
      <pointLight
        position={[0, 2.4, 1.8]}
        intensity={1.7}
        distance={12}
        decay={1.6}
        color="#A5B4FC"
      />

      {/* Panoramic Deep-Space Galaxy Vista outside the back window */}
      <GalaxyShader
        position={[0, 2.1, -8.5]}
        args={[18, 10]}
        intensity={1.15}
        reducedMotion={reducedMotion}
      />

      {/* Parallax 3D Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#E2E8F0"
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* Distant Atmospheric Planet visible through the right window bay */}
      <group position={[2.6, 2.45, -6.4]}>
        <mesh>
          <sphereGeometry args={[0.58, 36, 36]} />
          <meshStandardMaterial
            color="#3B2D6E"
            emissive="#6D28D9"
            emissiveIntensity={0.22}
            roughness={0.65}
          />
        </mesh>
        <mesh scale={1.07}>
          <sphereGeometry args={[0.58, 28, 28]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>
        <mesh rotation={[Math.PI * 0.42, 0.25, 0.12]}>
          <ringGeometry args={[0.78, 1.08, 48]} />
          <meshBasicMaterial
            color="#C084FC"
            transparent
            opacity={0.32}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
