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
  const motesRef = useRef<THREE.Points>(null);
  const sunRef = useRef<THREE.Group>(null);

  const moteCount = isTablet ? 240 : 480;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(moteCount * 3);
    const col = new Float32Array(moteCount * 3);
    const palette = [
      new THREE.Color("#2563EB"),
      new THREE.Color("#F43F5E"),
      new THREE.Color("#10B981"),
      new THREE.Color("#F59E0B"),
      new THREE.Color("#06B6D4"),
      new THREE.Color("#FFFFFF"),
    ];

    for (let i = 0; i < moteCount; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);

      const radius = 9 + rx * 18;
      const theta = ry * Math.PI * 2;
      const phi = Math.acos(2 * rz - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [moteCount]);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    if (motesRef.current) {
      motesRef.current.rotation.y += delta * 0.015;
    }
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.12;
      sunRef.current.position.y = 3.2 + Math.sin(clock.getElapsedTime() * 0.7) * 0.12;
    }
  });

  return (
    <group>
      <fog attach="fog" args={["#E0F2FE", 16, 42]} />

      {/* Bright playful studio + solar lighting */}
      <hemisphereLight args={["#FFFFFF", "#CBD5E1", 1.25]} />
      <directionalLight position={[6, 10, 7]} intensity={1.55} color="#FFFBEB" />
      <directionalLight position={[-6, 5, -3]} intensity={0.75} color="#BAE6FD" />
      <pointLight position={[0, 3.2, -3]} intensity={1.8} distance={16} color="#F59E0B" />

      {/* Colorful floating solar motes */}
      <points ref={motesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* Central Glowing Solar Core in the sky behind the Robo-Island */}
      <group ref={sunRef} position={[0, 3.2, -5.2]}>
        <mesh>
          <sphereGeometry args={[1.45, 36, 36]} />
          <meshStandardMaterial
            color="#F59E0B"
            emissive="#F97316"
            emissiveIntensity={0.65}
            roughness={0.25}
          />
        </mesh>
        {/* Inner solar halo */}
        <mesh scale={1.16}>
          <sphereGeometry args={[1.45, 32, 32]} />
          <meshBasicMaterial color="#FDE68A" transparent opacity={0.28} />
        </mesh>
        {/* Tilted orbital rings around the Sun */}
        <mesh rotation={[Math.PI * 0.42, 0.2, 0]}>
          <torusGeometry args={[2.35, 0.04, 14, 72]} />
          <meshStandardMaterial color="#F43F5E" emissive="#F43F5E" emissiveIntensity={0.35} />
        </mesh>
        <mesh rotation={[-Math.PI * 0.35, -0.25, 0.2]}>
          <torusGeometry args={[2.85, 0.03, 14, 72]} />
          <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={0.35} />
        </mesh>
      </group>

      {/* Distant playful pastel planets */}
      <mesh position={[-6.8, 4.2, -9.5]}>
        <sphereGeometry args={[0.7, 24, 24]} />
        <meshStandardMaterial color="#10B981" roughness={0.3} />
      </mesh>
      <mesh position={[7.2, 3.8, -10.5]}>
        <sphereGeometry args={[0.9, 24, 24]} />
        <meshStandardMaterial color="#8B5CF6" roughness={0.3} />
      </mesh>
    </group>
  );
}
