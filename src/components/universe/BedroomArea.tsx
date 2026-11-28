"use client";

import { useMemo, useEffect } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function createPillowGeometry(w: number, h: number, d: number): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, h, d, 18, 10, 18);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = x / (w / 2);
    const nz = z / (d / 2);
    // Natural plump center + pinched pillow seams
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
    // Soft cloth drape along edges + gentle organic wrinkles
    const edgeDrop = Math.pow(Math.max(0, Math.abs(nz) - 0.72) / 0.28, 2) * 0.09;
    const wrinkle = Math.sin(nx * 9 + nz * 4) * 0.012;
    pos.setY(i, y - edgeDrop + (y > 0 ? wrinkle : 0));
  }
  geo.computeVertexNormals();
  return geo;
}

export default function BedroomArea() {
  const fabricTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#5B3B7A";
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

  const pillowBackGeo = useMemo(() => createPillowGeometry(0.42, 0.16, 0.62), []);
  const pillowFrontGeo = useMemo(() => createPillowGeometry(0.32, 0.14, 0.46), []);
  const duvetGeo = useMemo(() => createDuvetGeometry(1.52, 0.24, 1.64), []);

  useEffect(() => {
    return () => {
      fabricTexture?.dispose();
      pillowBackGeo.dispose();
      pillowFrontGeo.dispose();
      duvetGeo.dispose();
    };
  }, [fabricTexture, pillowBackGeo, pillowFrontGeo, duvetGeo]);

  return (
    <group>
      {/* ==================== FUTURISTIC BED ==================== */}
      <group position={[-2.55, 0, -0.45]} rotation={[0, 0.08, 0]}>
        {/* Sculpted Upholstered Bed Frame Base */}
        <RoundedBox
          args={[2.35, 0.34, 1.72]}
          radius={0.08}
          smoothness={4}
          position={[0, 0.22, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#252440" roughness={0.62} metalness={0.18} />
        </RoundedBox>

        {/* Subtle Magenta/Pink Under-Bed Ambient Illumination */}
        <mesh position={[0, 0.045, 0]}>
          <boxGeometry args={[2.12, 0.018, 1.5]} />
          <meshBasicMaterial color="#F472B6" />
        </mesh>

        {/* Tufted / Paneled Headboard */}
        <RoundedBox
          args={[0.24, 0.94, 1.78]}
          radius={0.09}
          smoothness={4}
          position={[-1.08, 0.56, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#2E2C50" roughness={0.68} metalness={0.12} />
        </RoundedBox>

        {/* Mattress */}
        <RoundedBox
          args={[2.1, 0.22, 1.58]}
          radius={0.06}
          smoothness={4}
          position={[0.04, 0.46, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#E2DFF0" roughness={0.85} metalness={0.02} />
        </RoundedBox>

        {/* Sculpted Draped Duvet */}
        <mesh position={[0.36, 0.5, 0]} geometry={duvetGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={fabricTexture ?? undefined}
            bumpMap={fabricTexture ?? undefined}
            bumpScale={0.015}
            color="#6E458F"
            roughness={0.9}
            metalness={0.02}
          />
        </mesh>

        {/* Soft Throw Blanket */}
        <RoundedBox
          args={[0.62, 0.26, 1.65]}
          radius={0.06}
          smoothness={4}
          position={[0.78, 0.5, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={fabricTexture ?? undefined}
            color="#9D4EDD"
            roughness={0.92}
            metalness={0.02}
          />
        </RoundedBox>

        {/* 4 Organic Sculpted Pillows */}
        {[-0.42, 0.42].map((z, idx) => (
          <group key={idx}>
            <mesh
              position={[-0.76, 0.64, z]}
              rotation={[0, 0, -0.22]}
              geometry={pillowBackGeo}
              castShadow
            >
              <meshStandardMaterial color="#E8E4F5" roughness={0.88} />
            </mesh>
            <mesh
              position={[-0.55, 0.62, z * 0.92]}
              rotation={[0, 0, -0.32]}
              geometry={pillowFrontGeo}
              castShadow
            >
              <meshStandardMaterial color="#C084FC" roughness={0.86} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ==================== NIGHTSTAND & WARM PRACTICAL LAMP ==================== */}
      <group position={[-3.35, 0, -1.78]}>
        <RoundedBox
          args={[0.56, 0.52, 0.52]}
          radius={0.04}
          smoothness={3}
          position={[0, 0.26, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#23243E" roughness={0.5} metalness={0.25} />
        </RoundedBox>
        <mesh position={[0.285, 0.34, 0]}>
          <boxGeometry args={[0.01, 0.015, 0.42]} />
          <meshBasicMaterial color="#A855F7" />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 0.08, 20]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.11, 0.16, 0.2, 24]} />
          <meshStandardMaterial
            color="#FDE68A"
            emissive="#FDBA74"
            emissiveIntensity={0.68}
            roughness={0.4}
          />
        </mesh>
        <pointLight
          position={[0, 0.78, 0]}
          intensity={1.15}
          distance={3.6}
          decay={2}
          color="#FDBA74"
        />
      </group>

      {/* ==================== COZY LOUNGE CHAIR ==================== */}
      <group position={[-1.4, 0, -2.55]} rotation={[0, 0.55, 0]}>
        <RoundedBox
          args={[0.8, 0.3, 0.8]}
          radius={0.12}
          smoothness={4}
          position={[0, 0.18, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#582F7D" roughness={0.85} />
        </RoundedBox>
        <RoundedBox
          args={[0.8, 0.62, 0.24]}
          radius={0.1}
          smoothness={4}
          position={[0, 0.5, -0.26]}
          rotation={[-0.18, 0, 0]}
          castShadow
        >
          <meshStandardMaterial color="#6B3A96" roughness={0.85} />
        </RoundedBox>
      </group>
    </group>
  );
}
