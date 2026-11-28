"use client";

import { useEffect, useMemo, useState } from "react";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface WorkstationProps {
  onSelectAbout: () => void;
  reducedMotion: boolean;
}

export default function Workstation({ onSelectAbout }: WorkstationProps) {
  const [hovered, setHovered] = useState(false);

  const screenTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#061428";
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 488, 296);

    ctx.fillStyle = "#00E5FF";
    ctx.font = "bold 20px monospace";
    ctx.fillText("BHOOMIKA BHATT // iOS & UI/UX", 30, 54);

    ctx.fillStyle = "#E2E8F0";
    ctx.font = "15px monospace";
    [
      "> Swift · SwiftUI · UIKit · Core ML",
      "> Graphic Era University, Dehradun",
      "> Infosys Mysuru · Apple iOS Centre",
      "",
      "[ CLICK WORKSTATION: ABOUT ME ]",
    ].forEach((line, idx) => {
      ctx.fillStyle = idx === 4 ? "#34D399" : "#CBD5E1";
      ctx.fillText(line, 30, 106 + idx * 36);
    });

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

  return (
    <group>
      {/* Right-Side Curved Dual-Monitor Workstation (Image 1) */}
      <group
        position={[2.45, 0, -0.2]}
        rotation={[0, -0.35, 0]}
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
        {/* Sleek Desk */}
        <mesh position={[0, 0.78, 0]}>
          <boxGeometry args={[2.1, 0.08, 0.92]} />
          <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.74, 0.46]}>
          <boxGeometry args={[2.06, 0.02, 0.02]} />
          <meshBasicMaterial color={hovered ? "#F472B6" : "#38BDF8"} />
        </mesh>
        {[-0.9, 0.9].map((x) => (
          <mesh key={x} position={[x, 0.38, 0]}>
            <boxGeometry args={[0.08, 0.76, 0.72]} />
            <meshStandardMaterial color="#1E293B" metalness={0.6} roughness={0.35} />
          </mesh>
        ))}

        {/* Primary Monitor */}
        <mesh position={[-0.25, 1.18, -0.18]}>
          <boxGeometry args={[1.05, 0.62, 0.04]} />
          <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[-0.25, 1.18, -0.155]}>
          <planeGeometry args={[0.98, 0.55]} />
          {screenTexture ? (
            <meshBasicMaterial map={screenTexture} />
          ) : (
            <meshBasicMaterial color="#0EA5E9" />
          )}
        </mesh>

        {/* Secondary Vertical/Angled Monitor */}
        <mesh position={[0.56, 1.16, -0.08]} rotation={[0, -0.35, 0]}>
          <boxGeometry args={[0.56, 0.56, 0.04]} />
          <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0.55, 1.16, -0.055]} rotation={[0, -0.35, 0]}>
          <planeGeometry args={[0.5, 0.5]} />
          <meshBasicMaterial color="#1D4ED8" />
        </mesh>

        {/* Ergonomic Chair */}
        <group position={[-0.1, 0, 0.72]} rotation={[0, -0.25, 0]}>
          <mesh position={[0, 0.44, 0]}>
            <boxGeometry args={[0.52, 0.09, 0.48]} />
            <meshStandardMaterial color="#1E293B" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.88, 0.2]} rotation={[0.12, 0, 0]}>
            <boxGeometry args={[0.48, 0.8, 0.09]} />
            <meshStandardMaterial color="#1E293B" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.4, 12]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>

        <Html position={[0, 1.72, -0.1]} center distanceFactor={6}>
          <div
            className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 ${
              hovered
                ? "border-[#00E5FF] bg-[#00E5FF] text-[#060914]"
                : "border-[#00E5FF]/40 bg-[#060914]/90 text-[#F1F5F9]"
            }`}
          >
            Workstation · About Me
          </div>
        </Html>
      </group>
    </group>
  );
}
