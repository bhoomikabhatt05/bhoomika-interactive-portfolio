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

  const starCount = isTablet ? 320 : 640;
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
      <color attach="background" args={["#060712"]} />
      <fog attach="fog" args={["#090B1A", 11, 28]} />

      {/* Realistic Interior & Window PBR Reflections */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="circle"
            intensity={2.4}
            color="#A855F7"
            scale={[5, 5, 1]}
            position={[0, 4, -0.5]}
          />
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#38BDF8"
            scale={[7, 3.5, 1]}
            position={[0, 1.6, -5]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#F472B6"
            scale={[4, 2.2, 1]}
            position={[-4, 1.2, 0]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#60A5FA"
            scale={[4, 2.2, 1]}
            position={[4, 1.2, 0]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>

      {/* Multi-layered Architectural Lighting */}
      <hemisphereLight args={["#C4B5FD", "#1A1B32", 0.72]} />

      {/* Cool electric-blue galaxy light entering through panoramic window */}
      <directionalLight
        position={[0, 3.4, -4.6]}
        intensity={1.55}
        color="#7DD3FC"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />

      {/* Diffused violet-purple light from recessed ceiling galaxy */}
      <pointLight
        position={[0, 3.65, -0.4]}
        intensity={3.0}
        distance={11}
        decay={1.8}
        color="#A855F7"
      />

      {/* Soft magenta accent around bed */}
      <pointLight
        position={[-2.6, 1.6, 0.2]}
        intensity={2.2}
        distance={7.5}
        decay={2}
        color="#F472B6"
      />

      {/* Crisp cyan-blue accent at workstation */}
      <pointLight
        position={[2.5, 2.0, -0.2]}
        intensity={2.2}
        distance={7}
        decay={2}
        color="#38BDF8"
      />

      {/* Balanced interior fill so architectural corners & curtains are readable */}
      <pointLight
        position={[0, 2.3, 2.4]}
        intensity={1.85}
        distance={13}
        decay={1.5}
        color="#A5B4FC"
      />

      {/* Deep-Space Galaxy Vista outside the panoramic window */}
      <GalaxyShader
        position={[0, 2.1, -9.2]}
        args={[20, 11]}
        intensity={1.15}
        reducedMotion={reducedMotion}
      />

      {/* Parallax Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#E2E8F0"
          transparent
          opacity={0.88}
          sizeAttenuation
        />
      </points>

      {/* Distant Ringed Planet outside right window bay */}
      <group position={[2.3, 2.35, -6.8]}>
        <mesh>
          <sphereGeometry args={[0.56, 36, 36]} />
          <meshStandardMaterial
            color="#3B2D6E"
            emissive="#6D28D9"
            emissiveIntensity={0.24}
            roughness={0.62}
          />
        </mesh>
        <mesh scale={1.08}>
          <sphereGeometry args={[0.56, 28, 28]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>
        <mesh rotation={[Math.PI * 0.42, 0.25, 0.12]}>
          <ringGeometry args={[0.76, 1.06, 48]} />
          <meshBasicMaterial
            color="#C084FC"
            transparent
            opacity={0.34}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
