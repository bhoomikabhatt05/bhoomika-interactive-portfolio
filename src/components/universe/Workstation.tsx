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

  // Retro-futuristic green/cyan terminal CRT texture (inspired by Image 3)
  const crtTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 384;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#031412";
    ctx.fillRect(0, 0, 512, 384);

    // Subtle CRT scanlines
    ctx.fillStyle = "rgba(0, 255, 180, 0.05)";
    for (let y = 0; y < 384; y += 6) {
      ctx.fillRect(0, y, 512, 2);
    }

    ctx.strokeStyle = "#10B981";
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 476, 348);

    ctx.fillStyle = "#34D399";
    ctx.font = "bold 20px monospace";
    ctx.fillText("BHOOMIKA_OS // v2.6", 38, 62);

    ctx.fillStyle = "#00E5FF";
    ctx.font = "16px monospace";
    const lines = [
      "> ROLE: iOS & UI/UX ENGINEER",
      "> STACK: SWIFT · SWIFTUI · CORE ML",
      "> UNIV: GRAPHIC ERA UNIVERSITY",
      "> STATUS: READY FOR MISSIONS",
      "",
      "[ CLICK MONITOR: ABOUT ME ]",
    ];
    lines.forEach((line, idx) => {
      ctx.fillText(line, 38, 118 + idx * 36);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      crtTexture?.dispose();
      document.body.style.cursor = "auto";
    };
  }, [crtTexture]);

  const ledColors = ["#EF4444", "#F59E0B", "#10B981", "#00E5FF", "#FF4FD8", "#38BDF8"];

  return (
    <group>
      {/* Full Foreground Command Desk spanning across the observatory */}
      <group position={[0, 0, -0.35]}>
        {/* Main Desk Slab */}
        <mesh position={[0, 0.82, 0]}>
          <boxGeometry args={[6.4, 0.1, 1.55]} />
          <meshStandardMaterial color="#1E293B" metalness={0.65} roughness={0.3} />
        </mesh>
        {/* Glowing Cyan Desk Front Trim */}
        <mesh position={[0, 0.78, 0.78]}>
          <boxGeometry args={[6.36, 0.025, 0.02]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
        {/* Desk Legs / Pedestals */}
        {[-2.8, 2.8].map((x) => (
          <mesh key={x} position={[x, 0.4, 0]}>
            <boxGeometry args={[0.25, 0.8, 1.3]} />
            <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Interactive Retro-Futuristic Terminal Monitor + Keyboard (About Me) */}
      <group
        position={[-1.15, 0.87, -0.45]}
        rotation={[0, 0.18, 0]}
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
        {/* Console Base with Glowing Colorful LED Buttons */}
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[1.15, 0.16, 0.68]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.35} metalness={0.35} />
        </mesh>
        {ledColors.map((c, idx) => (
          <mesh key={idx} position={[-0.38 + idx * 0.15, 0.11, 0.345]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial color={c} />
          </mesh>
        ))}

        {/* Chunky CRT Monitor Housing */}
        <mesh position={[0, 0.56, -0.04]}>
          <boxGeometry args={[1.05, 0.78, 0.65]} />
          <meshStandardMaterial
            color="#E2E8F0"
            emissive={hovered ? "#00E5FF" : "#000000"}
            emissiveIntensity={hovered ? 0.15 : 0}
            roughness={0.32}
            metalness={0.25}
          />
        </mesh>
        {/* Dark Screen Bezel */}
        <mesh position={[0, 0.56, 0.29]}>
          <boxGeometry args={[0.92, 0.64, 0.03]} />
          <meshStandardMaterial color="#0F172A" roughness={0.2} metalness={0.6} />
        </mesh>
        {/* Glowing CRT Screen */}
        <mesh position={[0, 0.56, 0.31]}>
          <planeGeometry args={[0.84, 0.56]} />
          {crtTexture ? (
            <meshBasicMaterial map={crtTexture} />
          ) : (
            <meshBasicMaterial color="#064E3B" />
          )}
        </mesh>

        {/* Mechanical Keyboard on Desk */}
        <group position={[0.1, 0.03, 0.55]}>
          <mesh>
            <boxGeometry args={[0.95, 0.05, 0.34]} />
            <meshStandardMaterial color="#94A3B8" roughness={0.4} metalness={0.3} />
          </mesh>
          {[-0.08, 0, 0.08].map((zOff, row) => (
            <mesh key={row} position={[0, 0.03, zOff]}>
              <boxGeometry args={[0.84, 0.02, 0.055]} />
              <meshStandardMaterial color="#E2E8F0" roughness={0.5} />
            </mesh>
          ))}
        </group>

        {/* Mouse */}
        <mesh position={[0.75, 0.03, 0.55]}>
          <capsuleGeometry args={[0.055, 0.06, 8, 12]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.3} />
        </mesh>

        <Html position={[0, 1.15, 0]} center distanceFactor={6}>
          <div
            className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 ${
              hovered
                ? "border-[#00E5FF] bg-[#00E5FF] text-[#060914] shadow-[0_0_24px_rgba(0,229,255,0.65)]"
                : "border-[#00E5FF]/40 bg-[#060914]/90 text-[#F1F5F9]"
            }`}
          >
            Terminal · About Me
          </div>
        </Html>
      </group>
    </group>
  );
}
