"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface WorkstationProps {
  onSelectAbout: () => void;
  reducedMotion: boolean;
}

export default function Workstation({
  onSelectAbout,
  reducedMotion,
}: WorkstationProps) {
  const [hovered, setHovered] = useState(false);
  const botRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (botRef.current) {
      botRef.current.position.y = 0.22 + Math.sin(t * 2.0) * 0.07;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.9) * 0.18;
      headRef.current.rotation.z = Math.sin(t * 1.2) * 0.05;
    }
  });

  return (
    <group
      position={[-2.1, 0, -0.4]}
      rotation={[0, 0.42, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectAbout();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Brushed titanium landing pad */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.62, 0.72, 0.08, 32]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.5} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.45, 0.54, 32]} />
        <meshBasicMaterial color={hovered ? "#F43F5E" : "#2563EB"} />
      </mesh>

      {/* Cute Astro-style Companion Robot */}
      <group ref={botRef} position={[0, 0.22, 0]} scale={hovered ? 1.08 : 1}>
        {/* Hover thruster ring */}
        <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.24, 0.035, 12, 32]} />
          <meshBasicMaterial color="#06B6D4" />
        </mesh>

        {/* Rounded white-ceramic torso */}
        <mesh position={[0, 0.36, 0]}>
          <capsuleGeometry args={[0.25, 0.22, 12, 24]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.22} metalness={0.15} />
        </mesh>

        {/* Chest core badge */}
        <mesh position={[0, 0.38, 0.24]}>
          <cylinderGeometry args={[0.08, 0.08, 0.03, 20]} />
          <meshStandardMaterial
            color="#2563EB"
            emissive="#06B6D4"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Left & right little arms */}
        <mesh position={[-0.33, 0.36, 0.04]} rotation={[0, 0, 0.3]}>
          <capsuleGeometry args={[0.06, 0.16, 8, 16]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.3} metalness={0.3} />
        </mesh>
        <mesh position={[0.33, 0.36, 0.04]} rotation={[0, 0, -0.3]}>
          <capsuleGeometry args={[0.06, 0.16, 8, 16]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.3} metalness={0.3} />
        </mesh>

        {/* Head group */}
        <group ref={headRef} position={[0, 0.86, 0]}>
          {/* Rounded white helmet */}
          <mesh>
            <boxGeometry args={[0.56, 0.42, 0.44]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.15} />
          </mesh>

          {/* Glossy dark visor */}
          <mesh position={[0, 0.0, 0.215]}>
            <boxGeometry args={[0.46, 0.26, 0.03]} />
            <meshStandardMaterial color="#0F172A" roughness={0.1} metalness={0.8} />
          </mesh>

          {/* Glowing Cyan LED eyes */}
          <mesh position={[-0.11, 0.02, 0.235]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshBasicMaterial color={hovered ? "#F43F5E" : "#00E5FF"} />
          </mesh>
          <mesh position={[0.11, 0.02, 0.235]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshBasicMaterial color={hovered ? "#F43F5E" : "#00E5FF"} />
          </mesh>

          {/* Ear accents */}
          <mesh position={[-0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} />
            <meshStandardMaterial color="#2563EB" roughness={0.3} />
          </mesh>
          <mesh position={[0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} />
            <meshStandardMaterial color="#2563EB" roughness={0.3} />
          </mesh>

          {/* Antenna */}
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.015, 0.02, 0.16, 10]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.6} />
          </mesh>
          <mesh position={[0, 0.38, 0]}>
            <sphereGeometry args={[0.045, 14, 14]} />
            <meshStandardMaterial
              color="#F43F5E"
              emissive="#F43F5E"
              emissiveIntensity={0.7}
            />
          </mesh>
        </group>
      </group>

      <Html position={[0, 1.82, 0]} center distanceFactor={7}>
        <div
          className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] shadow-md transition-all duration-200 ${
            hovered
              ? "border-[#2563EB] bg-[#2563EB] text-white"
              : "border-[#11131A]/15 bg-white/95 text-[#11131A]"
          }`}
        >
          Robo-Guide · About Me
        </div>
      </Html>
    </group>
  );
}
