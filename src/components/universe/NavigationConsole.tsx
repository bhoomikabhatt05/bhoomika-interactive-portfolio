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

function OrbitStation({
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
  const orbRef = useRef<THREE.Group>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion || !orbRef.current) return;
    orbRef.current.rotation.y = clock.getElapsedTime() * 0.55;
    orbRef.current.position.y =
      1.26 + Math.sin(clock.getElapsedTime() * 1.5 + position[0]) * 0.05;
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
      {/* Sleek robot-pad pedestal */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.18, 0.28, 0.84, 24]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.25} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.14, 0.2, 24]} />
        <meshBasicMaterial color={color} transparent opacity={hovered ? 1 : 0.8} />
      </mesh>

      {/* Orbiting Planet/Satellite */}
      <group ref={orbRef} position={[0, 1.26, 0]} scale={hovered ? 1.15 : 1}>
        <mesh>
          <dodecahedronGeometry args={[0.21, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.45 : 0.2}
            metalness={0.25}
            roughness={0.22}
          />
        </mesh>
        <mesh rotation={[Math.PI * 0.35, 0.2, 0]}>
          <torusGeometry args={[0.34, 0.015, 10, 36]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>

      <Html position={[0, 1.72, 0]} center distanceFactor={7}>
        <div
          className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] shadow-md transition-all duration-200 ${
            hovered
              ? "border-transparent text-white"
              : "border-[#11131A]/15 bg-white/95 text-[#11131A]"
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
  const dishRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (reducedMotion || !dishRef.current) return;
    dishRef.current.rotation.z = clock.getElapsedTime() * 0.4;
  });

  return (
    <group>
      {/* Central Robo-Comms Beacon (Cyan) */}
      <group
        position={[0, 0, 1.65]}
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
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.36, 0.48, 0.76, 28]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.25} roughness={0.28} />
        </mesh>

        <mesh position={[0, 0.78, 0.03]} rotation={[0.25, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.05, 28]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={hovered ? 0.45 : 0.2}
            metalness={0.3}
            roughness={0.22}
          />
        </mesh>

        <mesh ref={dishRef} position={[0, 1.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.28, 0.018, 12, 48]} />
          <meshBasicMaterial color={hovered ? "#2563EB" : "#06B6D4"} />
        </mesh>

        <Html position={[0, 1.42, 0]} center distanceFactor={7}>
          <div
            className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] shadow-md transition-all duration-200 ${
              hovered
                ? "border-[#06B6D4] bg-[#06B6D4] text-white"
                : "border-[#11131A]/15 bg-white/95 text-[#11131A]"
            }`}
          >
            Comms · Contact
          </div>
        </Html>
      </group>

      {/* Left Station: Experience (Emerald) */}
      <OrbitStation
        position={[-2.8, 0, 0.85]}
        label="Timeline · Experience"
        color="#10B981"
        onClick={() => onSelectPanel("experience")}
        reducedMotion={reducedMotion}
      />

      {/* Right Station: Skills (Amber) */}
      <OrbitStation
        position={[2.8, 0, 0.85]}
        label="Matrix · Skills"
        color="#F59E0B"
        onClick={() => onSelectPanel("skills")}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
