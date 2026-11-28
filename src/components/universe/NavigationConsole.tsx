"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { PanelType } from "./types";

interface NavigationConsoleProps {
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
  reducedMotion: boolean;
}

function StationBeacon({
  position,
  label,
  color,
  onClick,
  reducedMotion,
}: {
  position: [number, number, number];
  label: string;
  color: string;
  onClick: () => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const crystalRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion || !crystalRef.current) return;
    crystalRef.current.rotation.y = clock.getElapsedTime() * 0.6;
    crystalRef.current.position.y =
      1.26 + Math.sin(clock.getElapsedTime() * 1.6 + position[0]) * 0.04;
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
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
      {/* Sleek pillar base */}
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.18, 0.28, 0.96, 16]} />
        <meshStandardMaterial color="#1A1230" metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.97, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.14, 0.19, 24]} />
        <meshBasicMaterial color={color} transparent opacity={hovered ? 0.95 : 0.55} />
      </mesh>

      {/* Floating beacon crystal */}
      <mesh ref={crystalRef} position={[0, 1.26, 0]} scale={hovered ? 1.18 : 1}>
        <dodecahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#21153A"
          emissive={color}
          emissiveIntensity={hovered ? 0.9 : 0.45}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>

      <Html position={[0, 1.64, 0]} center distanceFactor={7}>
        <div
          className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-200 ${
            hovered
              ? "border-[#E7A9D2] bg-[#21153A]/95 text-[#F5F1FA]"
              : "border-[#B69AFF]/30 bg-[#100D20]/80 text-[#C5BDD6]"
          }`}
        >
          {label}
        </div>
      </Html>
    </group>
  );
}

export default function NavigationConsole({
  onSelectPanel,
  reducedMotion,
}: NavigationConsoleProps) {
  const holoRingRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (reducedMotion || !holoRingRef.current) return;
    holoRingRef.current.rotation.z = clock.getElapsedTime() * 0.35;
  });

  return (
    <group>
      {/* Central Navigation Console (Contact / Comm Link) */}
      <group
        position={[0, 0, 1.6]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPanel("contact");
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
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.42, 0.56, 0.84, 24]} />
          <meshStandardMaterial color="#1D1336" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Angled console surface */}
        <mesh position={[0, 0.86, 0.05]} rotation={[0.3, 0, 0]}>
          <cylinderGeometry args={[0.44, 0.44, 0.05, 24]} />
          <meshStandardMaterial
            color="#21153A"
            emissive="#7552B8"
            emissiveIntensity={hovered ? 0.5 : 0.2}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>

        {/* Holographic ring */}
        <mesh ref={holoRingRef} position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.32, 0.012, 12, 48]} />
          <meshBasicMaterial color={hovered ? "#E7A9D2" : "#B69AFF"} />
        </mesh>

        <Html position={[0, 1.48, 0]} center distanceFactor={7}>
          <div
            className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-200 ${
              hovered
                ? "border-[#E7A9D2] bg-[#21153A]/95 text-[#F5F1FA]"
                : "border-[#B69AFF]/30 bg-[#100D20]/80 text-[#C5BDD6]"
            }`}
          >
            Comm Console · Contact
          </div>
        </Html>
      </group>

      {/* Left-back Beacon: Experience */}
      <StationBeacon
        position={[-3.3, 0, 1.1]}
        label="Timeline · Experience"
        color="#B69AFF"
        onClick={() => onSelectPanel("experience")}
        reducedMotion={reducedMotion}
      />

      {/* Right-back Beacon: Skills & Tech */}
      <StationBeacon
        position={[3.3, 0, 1.1]}
        label="Matrix · Skills"
        color="#E7A9D2"
        onClick={() => onSelectPanel("skills")}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
