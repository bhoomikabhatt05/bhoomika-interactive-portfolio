"use client";

import { useMemo, useEffect } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export default function BedroomArea() {
  // Subtle woven fabric texture for bedding & pillows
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
      ctx.fillStyle = y % 8 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.04)";
      ctx.fillRect(0, y, 256, 2);
    }
    for (let x = 0; x < 256; x += 4) {
      ctx.fillStyle = x % 8 === 0 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.03)";
      ctx.fillRect(x, 0, 2, 256);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      fabricTexture?.dispose();
    };
  }, [fabricTexture]);

  return (
    <group>
      {/* ==================== FUTURISTIC BED (Left Foreground/Midground) ==================== */}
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
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[2.15, 0.02, 1.52]} />
          <meshBasicMaterial color="#F472B6" />
        </mesh>

        {/* Rounded Upholstered Headboard */}
        <RoundedBox
          args={[0.24, 0.92, 1.78]}
          radius={0.09}
          smoothness={4}
          position={[-1.08, 0.56, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#2D2B4E" roughness={0.68} metalness={0.12} />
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

        {/* Soft Folded Duvet / Blanket */}
        <RoundedBox
          args={[1.48, 0.25, 1.62]}
          radius={0.08}
          smoothness={4}
          position={[0.36, 0.49, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={fabricTexture ?? undefined}
            color="#6E458F"
            roughness={0.88}
            metalness={0.03}
          />
        </RoundedBox>

        {/* Folded Throw Blanket across foot of bed */}
        <RoundedBox
          args={[0.62, 0.27, 1.64]}
          radius={0.06}
          smoothness={4}
          position={[0.78, 0.5, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#A855F7" roughness={0.92} metalness={0.02} />
        </RoundedBox>

        {/* 4 Layered Pillows (2 large back, 2 front accent) */}
        {[-0.42, 0.42].map((z, idx) => (
          <group key={idx}>
            <RoundedBox
              args={[0.38, 0.16, 0.58]}
              radius={0.06}
              smoothness={4}
              position={[-0.76, 0.65, z]}
              rotation={[0, 0, -0.22]}
              castShadow
            >
              <meshStandardMaterial color="#E8E4F5" roughness={0.86} />
            </RoundedBox>
            <RoundedBox
              args={[0.3, 0.14, 0.44]}
              radius={0.05}
              smoothness={4}
              position={[-0.56, 0.63, z * 0.92]}
              rotation={[0, 0, -0.32]}
              castShadow
            >
              <meshStandardMaterial color="#C084FC" roughness={0.85} />
            </RoundedBox>
          </group>
        ))}
      </group>

      {/* ==================== BEDSIDE NIGHTSTAND & WARM PRACTICAL LAMP ==================== */}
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
        {/* Drawer seam */}
        <mesh position={[0.285, 0.34, 0]}>
          <boxGeometry args={[0.01, 0.015, 0.42]} />
          <meshBasicMaterial color="#A855F7" />
        </mesh>
        {/* Warm Practical Lamp */}
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 0.08, 20]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.11, 0.16, 0.2, 24]} />
          <meshStandardMaterial
            color="#FDE68A"
            emissive="#FDBA74"
            emissiveIntensity={0.65}
            roughness={0.4}
          />
        </mesh>
        <pointLight
          position={[0, 0.78, 0]}
          intensity={1.1}
          distance={3.5}
          decay={2}
          color="#FDBA74"
        />
      </group>

      {/* ==================== COZY LOUNGE CHAIR (Reference 1 right-back corner) ==================== */}
      <group position={[-1.4, 0, -2.55]} rotation={[0, 0.55, 0]}>
        <RoundedBox
          args={[0.78, 0.32, 0.78]}
          radius={0.12}
          smoothness={4}
          position={[0, 0.2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#582F7D" roughness={0.82} />
        </RoundedBox>
        <RoundedBox
          args={[0.78, 0.62, 0.24]}
          radius={0.1}
          smoothness={4}
          position={[0, 0.52, -0.26]}
          rotation={[-0.18, 0, 0]}
          castShadow
        >
          <meshStandardMaterial color="#6B3A96" roughness={0.82} />
        </RoundedBox>
      </group>
    </group>
  );
}
