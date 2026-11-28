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

function HoloModule({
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
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion || !meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.55;
    meshRef.current.position.y =
      0.34 + Math.sin(clock.getElapsedTime() * 1.6 + position[0]) * 0.04;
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
      {/* Desk emitter pad */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.26, 0.32, 0.08, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.18, 0.24, 24]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* Holographic rotating polyhedron */}
      <mesh ref={meshRef} position={[0, 0.34, 0]} scale={hovered ? 1.18 : 1}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.85 : 0.45}
          wireframe={!hovered}
        />
      </mesh>

      <Html position={[0, 0.72, 0]} center distanceFactor={6}>
        <div
          className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] transition-all duration-200 ${
            hovered
              ? "border-transparent text-[#060914]"
              : "border-[#00E5FF]/35 bg-[#060914]/90 text-[#F1F5F9]"
          }`}
          style={hovered ? { backgroundColor: color } : undefined}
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
  const [hovered, setHovered] = useState(false);

  return (
    <group>
      {/* Right-Center Illuminated Comms Control Deck (Contact — like Image 3) */}
      <group
        position={[1.05, 0.87, -0.35]}
        rotation={[0, -0.15, 0]}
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
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[1.2, 0.14, 0.5]} />
          <meshStandardMaterial
            color="#CBD5E1"
            emissive={hovered ? "#00E5FF" : "#000000"}
            emissiveIntensity={hovered ? 0.2 : 0}
            metalness={0.4}
            roughness={0.3}
          />
        </mesh>
        {/* Glowing Amber & Cyan Telemetry Panels */}
        <mesh position={[-0.3, 0.16, 0]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.42, 0.04, 0.28]} />
          <meshBasicMaterial color="#FBBF24" />
        </mesh>
        <mesh position={[0.28, 0.16, 0]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.42, 0.04, 0.28]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>

        <Html position={[0, 0.5, 0]} center distanceFactor={6}>
          <div
            className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] transition-all duration-200 ${
              hovered
                ? "border-[#00E5FF] bg-[#00E5FF] text-[#060914]"
                : "border-[#00E5FF]/40 bg-[#060914]/90 text-[#F1F5F9]"
            }`}
          >
            Comms Deck · Contact
          </div>
        </Html>
      </group>

      {/* Left Desk Holo-Emitter: Experience (Emerald) */}
      <HoloModule
        position={[-2.55, 0.87, -0.5]}
        label="Timeline · Experience"
        color="#10B981"
        onClick={() => onSelectPanel("experience")}
        reducedMotion={reducedMotion}
      />

      {/* Right Desk Holo-Emitter: Skills (Amber) */}
      <HoloModule
        position={[2.55, 0.87, -0.5]}
        label="Matrix · Skills"
        color="#FBBF24"
        onClick={() => onSelectPanel("skills")}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
