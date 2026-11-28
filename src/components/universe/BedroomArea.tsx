"use client";

import { useMemo, useEffect, useState } from "react";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { PanelType } from "./types";

interface BedroomAreaProps {
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
}

function createPillowGeometry(w: number, h: number, d: number): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, h, d, 18, 10, 18);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = x / (w / 2);
    const nz = z / (d / 2);
    const puff = Math.cos(nx * Math.PI * 0.48) * Math.cos(nz * Math.PI * 0.48);
    const pinch = 1 - 0.16 * (nx * nx * nz * nz);
    pos.setY(i, y * (0.45 + 0.85 * puff) * pinch);
  }
  geo.computeVertexNormals();
  return geo;
}

function createDuvetGeometry(w: number, h: number, d: number): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, h, d, 24, 8, 24);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = x / (w / 2);
    const nz = z / (d / 2);
    const edgeDrop = Math.pow(Math.max(0, Math.abs(nx) - 0.72) / 0.28, 2) * 0.09;
    const wrinkle = Math.sin(nx * 4 + nz * 9) * 0.012;
    pos.setY(i, y - edgeDrop + (y > 0 ? wrinkle : 0));
  }
  geo.computeVertexNormals();
  return geo;
}

export default function BedroomArea({ onSelectPanel }: BedroomAreaProps) {
  const [hoveredAbout, setHoveredAbout] = useState(false);

  const fabricTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#7B669E";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.05)";
      ctx.fillRect(0, y, 256, 2);
    }
    for (let x = 0; x < 256; x += 4) {
      ctx.fillStyle = x % 8 === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)";
      ctx.fillRect(x, 0, 2, 256);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(5, 5);
    return tex;
  }, []);

  const aboutPosterTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 420;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#1E1933";
    ctx.fillRect(0, 0, 420, 540);
    ctx.strokeStyle = "#F0A6CA";
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, 384, 504);

    // Warm moon & hills illustration
    const grad = ctx.createRadialGradient(210, 175, 10, 210, 175, 120);
    grad.addColorStop(0, "#FDE68A");
    grad.addColorStop(0.5, "#FDBA74");
    grad.addColorStop(1, "rgba(253,186,116,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(210, 175, 120, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FAF3E8";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText("BHOOMIKA BHATT", 48, 360);
    ctx.fillStyle = "#B8A9E8";
    ctx.font = "16px monospace";
    ctx.fillText("B.Tech CSE · 2027", 48, 396);
    ctx.fillStyle = "#F0A6CA";
    ctx.font = "15px monospace";
    ctx.fillText("iOS & Software Engineer", 48, 426);
    ctx.fillStyle = "#C8BED8";
    ctx.font = "14px sans-serif";
    ctx.fillText("Click to read About Me ->", 48, 472);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const pillowBackGeo = useMemo(() => createPillowGeometry(0.62, 0.16, 0.42), []);
  const pillowFrontGeo = useMemo(() => createPillowGeometry(0.46, 0.14, 0.32), []);
  const duvetGeo = useMemo(() => createDuvetGeometry(1.66, 0.24, 1.54), []);

  useEffect(() => {
    return () => {
      fabricTexture?.dispose();
      aboutPosterTexture?.dispose();
      pillowBackGeo.dispose();
      pillowFrontGeo.dispose();
      duvetGeo.dispose();
      document.body.style.cursor = "auto";
    };
  }, [fabricTexture, aboutPosterTexture, pillowBackGeo, pillowFrontGeo, duvetGeo]);

  return (
    <group>
      {/* ==================== SLEEPING ALCOVE (Back-Left against Back Wall, facing +Z) ==================== */}
      <group position={[-2.45, 0, -2.95]}>
        {/* Low-Profile Walnut Platform Bed Frame */}
        <RoundedBox
          args={[1.82, 0.28, 2.38]}
          radius={0.06}
          smoothness={4}
          position={[0, 0.18, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#4E362C" roughness={0.55} metalness={0.06} />
        </RoundedBox>

        {/* Subtle Warm Amber Under-Bed Glow */}
        <mesh position={[0, 0.035, 0]}>
          <boxGeometry args={[1.64, 0.016, 2.18]} />
          <meshBasicMaterial color="#FDBA74" />
        </mesh>

        {/* Deep Plum Upholstered Headboard against Back Wall */}
        <RoundedBox
          args={[1.88, 0.98, 0.22]}
          radius={0.08}
          smoothness={4}
          position={[0, 0.56, -1.1]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#3F3259" roughness={0.78} metalness={0.04} />
        </RoundedBox>

        {/* Warm Cream Mattress */}
        <RoundedBox
          args={[1.64, 0.22, 2.12]}
          radius={0.06}
          smoothness={4}
          position={[0, 0.41, 0.04]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#FAF3E8" roughness={0.88} metalness={0.0} />
        </RoundedBox>

        {/* Soft Dusty-Lavender Draped Duvet */}
        <mesh position={[0, 0.46, 0.34]} geometry={duvetGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={fabricTexture ?? undefined}
            bumpMap={fabricTexture ?? undefined}
            bumpScale={0.014}
            color="#8573B3"
            roughness={0.9}
            metalness={0.02}
          />
        </mesh>

        {/* Dusty Pink Throw Blanket across the Foot of the Bed */}
        <RoundedBox
          args={[1.7, 0.25, 0.62]}
          radius={0.06}
          smoothness={4}
          position={[0, 0.46, 0.78]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={fabricTexture ?? undefined}
            color="#E8A4C4"
            roughness={0.92}
            metalness={0.02}
          />
        </RoundedBox>

        {/* 4 Sculpted Pillows */}
        {[-0.42, 0.42].map((x, idx) => (
          <group key={idx}>
            <mesh
              position={[x, 0.6, -0.78]}
              rotation={[0.38, 0, 0]}
              geometry={pillowBackGeo}
              castShadow
            >
              <meshStandardMaterial color="#FAF3E8" roughness={0.85} />
            </mesh>
            <mesh
              position={[x * 0.92, 0.58, -0.52]}
              rotation={[0.25, 0, 0]}
              geometry={pillowFrontGeo}
              castShadow
            >
              <meshStandardMaterial color={idx === 0 ? "#F0A6CA" : "#B8A9E8"} roughness={0.88} />
            </mesh>
          </group>
        ))}

        {/* Stylish Walnut Nightstand + Warm Table Lamp (Right of Bed) */}
        <group position={[1.28, 0, -0.82]}>
          <RoundedBox args={[0.52, 0.48, 0.48]} radius={0.03} position={[0, 0.24, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#4E362C" roughness={0.55} />
          </RoundedBox>
          <mesh position={[0, 0.34, 0.245]}>
            <boxGeometry args={[0.34, 0.02, 0.02]} />
            <meshStandardMaterial color="#FDBA74" metalness={0.4} roughness={0.3} />
          </mesh>
          {/* Warm Amber Dome Table Lamp */}
          <mesh position={[0, 0.56, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.07, 0.16, 14]} />
            <meshStandardMaterial color="#3B2F4A" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.71, 0]}>
            <cylinderGeometry args={[0.11, 0.17, 0.18, 22]} />
            <meshStandardMaterial
              color="#FFE4B8"
              emissive="#FDBA74"
              emissiveIntensity={0.85}
              roughness={0.4}
            />
          </mesh>
          <pointLight position={[0, 0.78, 0.08]} intensity={1.85} distance={4.8} decay={2} color="#FDBA74" />
        </group>
      </group>

      {/* ==================== READING & ABOUT ME NOOK (Front-Left near Window) ==================== */}
      <group position={[-2.95, 0, 2.05]}>
        {/* Plush Cream-Lavender Boucle Lounge Armchair */}
        <group position={[0.25, 0, 0.15]} rotation={[0, 0.75, 0]}>
          <RoundedBox args={[0.88, 0.32, 0.86]} radius={0.1} position={[0, 0.26, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#FAF3E8" roughness={0.92} />
          </RoundedBox>
          <RoundedBox args={[0.88, 0.52, 0.24]} radius={0.1} position={[0, 0.56, -0.32]} castShadow>
            <meshStandardMaterial color="#E6DCF7" roughness={0.9} />
          </RoundedBox>
          {[-0.38, 0.38].map((x) => (
            <RoundedBox key={x} args={[0.16, 0.34, 0.72]} radius={0.07} position={[x, 0.42, -0.02]} castShadow>
              <meshStandardMaterial color="#E6DCF7" roughness={0.9} />
            </RoundedBox>
          ))}
          {/* Pink Accent Cushion */}
          <RoundedBox args={[0.38, 0.34, 0.14]} radius={0.06} position={[0, 0.5, -0.14]} rotation={[-0.2, 0, 0]} castShadow>
            <meshStandardMaterial color="#F0A6CA" roughness={0.88} />
          </RoundedBox>
        </group>

        {/* Tall Arched Brass & Warm Shade Floor Lamp */}
        <group position={[-0.45, 0, -0.45]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.2, 0.04, 20]} />
            <meshStandardMaterial color="#4E362C" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.9, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.025, 1.76, 12]} />
            <meshStandardMaterial color="#D9A86C" metalness={0.55} roughness={0.35} />
          </mesh>
          <mesh position={[0.12, 1.72, 0.06]}>
            <cylinderGeometry args={[0.14, 0.22, 0.24, 24]} />
            <meshStandardMaterial
              color="#FFF0D4"
              emissive="#FDBA74"
              emissiveIntensity={0.75}
              roughness={0.45}
            />
          </mesh>
          <pointLight position={[0.12, 1.62, 0.06]} intensity={1.6} distance={4.5} decay={2} color="#FDBA74" />
        </group>

        {/* Interactive Framed "About Bhoomika" Display Easel */}
        <group
          position={[0.72, 0.75, 0.78]}
          rotation={[0, 0.9, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPanel("about");
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredAbout(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHoveredAbout(false);
            document.body.style.cursor = "auto";
          }}
        >
          {/* Wooden Display Easel Stand */}
          <mesh position={[0, -0.35, -0.06]} rotation={[0.14, 0, 0]} castShadow>
            <boxGeometry args={[0.06, 0.85, 0.05]} />
            <meshStandardMaterial color="#4E362C" roughness={0.55} />
          </mesh>
          <RoundedBox args={[0.74, 0.92, 0.045]} radius={0.015} castShadow>
            <meshStandardMaterial
              color="#5C4033"
              emissive={hoveredAbout ? "#F0A6CA" : "#000000"}
              emissiveIntensity={0.28}
              roughness={0.5}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[0.64, 0.82]} />
            {aboutPosterTexture ? (
              <meshBasicMaterial map={aboutPosterTexture} />
            ) : (
              <meshBasicMaterial color="#1E1933" />
            )}
          </mesh>
          {hoveredAbout && (
            <Html position={[0, 0.62, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#F0A6CA]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
                Reading Corner · About Me
              </div>
            </Html>
          )}
        </group>
      </group>

      {/* ==================== COCO'S PLUSH PET BED (On the Warm Center Rug) ==================== */}
      <group position={[-0.45, 0.01, 0.55]}>
        <mesh position={[0, 0.045, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.42, 0.46, 0.08, 32]} />
          <meshStandardMaterial color="#F0A6CA" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.37, 0.065, 14, 32]} />
          <meshStandardMaterial color="#FAF3E8" roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
}
