"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  const beaconRef = useRef<THREE.Mesh>(null);

  // Procedural canvas texture for the ultrawide monitor screen
  const screenTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Deep cosmic screen background
    ctx.fillStyle = "#100D20";
    ctx.fillRect(0, 0, 640, 320);

    // Subtle header bar
    ctx.fillStyle = "#21153A";
    ctx.fillRect(0, 0, 640, 42);

    // Window dots
    ["#E7A9D2", "#B69AFF", "#7552B8"].forEach((color, idx) => {
      ctx.beginPath();
      ctx.arc(24 + idx * 18, 21, 5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });

    ctx.fillStyle = "#C5BDD6";
    ctx.font = "14px monospace";
    ctx.fillText("BhoomikaBhatt.swift — Workspace", 92, 26);

    // Left column: Swift code lines
    const lines = [
      { text: "struct EngineerProfile {", color: "#E7A9D2" },
      { text: '  let name = "Bhoomika Bhatt"', color: "#F5F1FA" },
      { text: '  let focus = ["Swift", "SwiftUI", "UI/UX"]', color: "#B69AFF" },
      { text: '  let university = "Graphic Era University"', color: "#C5BDD6" },
      { text: "  func build() -> ReliableSoftware { ... }", color: "#B69AFF" },
      { text: "}", color: "#E7A9D2" },
    ];
    ctx.font = "15px monospace";
    lines.forEach((line, i) => {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 28, 92 + i * 30);
    });

    // Right status card
    ctx.strokeStyle = "rgba(182, 154, 255, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(430, 74, 180, 195);
    ctx.fillStyle = "rgba(117, 82, 184, 0.18)";
    ctx.fillRect(430, 74, 180, 195);

    ctx.fillStyle = "#B69AFF";
    ctx.font = "12px monospace";
    ctx.fillText("SYSTEM STATUS", 450, 104);
    ctx.fillStyle = "#F5F1FA";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("About Me", 450, 136);
    ctx.fillStyle = "#C5BDD6";
    ctx.font = "12px sans-serif";
    ctx.fillText("Click workstation", 450, 168);
    ctx.fillText("to inspect profile", 450, 186);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      screenTexture?.dispose();
      document.body.style.cursor = "auto";
    };
  }, [screenTexture]);

  useFrame(({ clock }) => {
    if (reducedMotion || !beaconRef.current) return;
    beaconRef.current.position.y =
      1.68 + Math.sin(clock.getElapsedTime() * 1.8) * 0.04;
  });

  const handleOver = () => {
    setHovered(true);
    document.body.style.cursor = "pointer";
  };

  const handleOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  return (
    <group
      position={[-2.35, 0, -0.75]}
      rotation={[0, 0.42, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectAbout();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        handleOver();
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        handleOut();
      }}
    >
      {/* Desk tabletop */}
      <mesh position={[0, 0.76, 0]}>
        <boxGeometry args={[1.9, 0.07, 0.92]} />
        <meshStandardMaterial
          color="#21153A"
          emissive={hovered ? "#7552B8" : "#000000"}
          emissiveIntensity={hovered ? 0.25 : 0}
          roughness={0.35}
          metalness={0.65}
        />
      </mesh>

      {/* Desk glowing trim */}
      <mesh position={[0, 0.725, 0.45]}>
        <boxGeometry args={[1.86, 0.02, 0.02]} />
        <meshBasicMaterial color={hovered ? "#E7A9D2" : "#B69AFF"} />
      </mesh>

      {/* Desk legs */}
      {[-0.82, 0.82].map((x) => (
        <mesh key={x} position={[x, 0.37, 0]}>
          <boxGeometry args={[0.07, 0.74, 0.72]} />
          <meshStandardMaterial color="#16102C" roughness={0.5} metalness={0.7} />
        </mesh>
      ))}

      {/* Monitor stand */}
      <mesh position={[0, 0.93, -0.22]}>
        <boxGeometry args={[0.12, 0.32, 0.08]} />
        <meshStandardMaterial color="#2A1C4A" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.8, -0.2]}>
        <boxGeometry args={[0.45, 0.025, 0.24]} />
        <meshStandardMaterial color="#2A1C4A" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Monitor chassis */}
      <mesh position={[0, 1.18, -0.18]}>
        <boxGeometry args={[1.28, 0.66, 0.04]} />
        <meshStandardMaterial
          color="#16102C"
          emissive={hovered ? "#B69AFF" : "#7552B8"}
          emissiveIntensity={hovered ? 0.35 : 0.12}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Monitor display */}
      <mesh position={[0, 1.18, -0.155]}>
        <planeGeometry args={[1.2, 0.58]} />
        {screenTexture ? (
          <meshBasicMaterial map={screenTexture} />
        ) : (
          <meshBasicMaterial color="#181230" />
        )}
      </mesh>

      {/* Keyboard / input deck */}
      <mesh position={[0, 0.805, 0.16]} rotation={[-0.06, 0, 0]}>
        <boxGeometry args={[0.56, 0.02, 0.2]} />
        <meshStandardMaterial
          color="#2A1C4A"
          emissive="#B69AFF"
          emissiveIntensity={hovered ? 0.3 : 0.12}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>

      {/* Ambient desk lamp */}
      <group position={[-0.72, 0.8, -0.22]}>
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.02, 0.025, 0.32, 12]} />
          <meshStandardMaterial color="#3A2863" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.04, 0.32, 0.04]} rotation={[0.4, 0, -0.3]}>
          <coneGeometry args={[0.09, 0.14, 16]} />
          <meshStandardMaterial
            color="#E7A9D2"
            emissive="#E7A9D2"
            emissiveIntensity={0.65}
          />
        </mesh>
      </group>

      {/* Floating interactive diamond marker */}
      <mesh ref={beaconRef} position={[0, 1.68, -0.16]}>
        <octahedronGeometry args={[0.075, 0]} />
        <meshStandardMaterial
          color={hovered ? "#E7A9D2" : "#B69AFF"}
          emissive={hovered ? "#E7A9D2" : "#B69AFF"}
          emissiveIntensity={hovered ? 1.1 : 0.65}
        />
      </mesh>

      <Html position={[0, 1.92, -0.16]} center distanceFactor={7}>
        <div
          className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-200 ${
            hovered
              ? "border-[#E7A9D2] bg-[#21153A]/95 text-[#F5F1FA] shadow-[0_0_20px_rgba(231,169,210,0.35)]"
              : "border-[#B69AFF]/30 bg-[#100D20]/80 text-[#C5BDD6]"
          }`}
        >
          Workstation · About Me
        </div>
      </Html>
    </group>
  );
}
