"use client";

import { useMemo, useEffect } from "react";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";

export default function MainRoom() {
  // Procedural glowing galaxy skylight & left-wall nebula mural texture
  const nebulaTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#080C1F";
    ctx.fillRect(0, 0, 512, 512);

    const g1 = ctx.createRadialGradient(256, 256, 20, 256, 256, 240);
    g1.addColorStop(0, "rgba(255, 160, 230, 0.95)");
    g1.addColorStop(0.28, "rgba(139, 92, 246, 0.75)");
    g1.addColorStop(0.58, "rgba(56, 189, 248, 0.45)");
    g1.addColorStop(1, "rgba(8, 12, 31, 1)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 220; i++) {
      const s1 = Math.sin(i * 17.3) * 43758.5453;
      const s2 = Math.sin(i * 63.7) * 43758.5453;
      ctx.fillStyle = i % 3 === 0 ? "#FDE68A" : "#FFFFFF";
      ctx.beginPath();
      ctx.arc((s1 - Math.floor(s1)) * 512, (s2 - Math.floor(s2)) * 512, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      nebulaTexture?.dispose();
    };
  }, [nebulaTexture]);

  return (
    <group>
      {/* Real-time Reflective Glossy Floor (reflects galaxy window, monitors, and ceiling) */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 12]} />
        <MeshReflectorMaterial
          blur={[300, 90]}
          resolution={512}
          mixBlur={0.85}
          mixStrength={1.35}
          roughness={0.32}
          depthScale={1.0}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#162038"
          metalness={0.55}
          mirror={0.45}
        />
      </mesh>

      {/* Back Wall with Hexagonal Space-Station Airlock Window */}
      <group position={[0, 2.05, -3.5]}>
        <mesh position={[0, 0, 0]}>
          <ringGeometry args={[2.05, 8.0, 6]} />
          <meshStandardMaterial
            color="#24304B"
            roughness={0.45}
            metalness={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Layered Hexagonal Airlock Frame */}
        <mesh rotation={[0, 0, Math.PI / 6]}>
          <torusGeometry args={[2.12, 0.16, 16, 6]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.1]} rotation={[0, 0, Math.PI / 6]}>
          <torusGeometry args={[1.98, 0.03, 12, 6]} />
          <meshBasicMaterial color="#38BDF8" />
        </mesh>
        <mesh position={[0, 0, 0.12]} rotation={[0, 0, Math.PI / 6]}>
          <torusGeometry args={[2.28, 0.025, 12, 6]} />
          <meshBasicMaterial color="#F472B6" />
        </mesh>
      </group>

      {/* Left Wall with Warm Coral-Orange Nebula Rings (Image 1) */}
      <group position={[-4.4, 2.1, -0.8]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[7.5, 4.4]} />
          <meshStandardMaterial color="#1B2238" roughness={0.6} />
        </mesh>
        {/* Glowing Cosmic Rings on Left Wall */}
        <mesh position={[-0.6, 0.35, 0.03]}>
          <ringGeometry args={[0.38, 0.44, 48]} />
          <meshBasicMaterial color="#FB923C" />
        </mesh>
        <mesh position={[-0.6, 0.35, 0.02]}>
          <circleGeometry args={[0.36, 32]} />
          <meshBasicMaterial color="#F43F5E" transparent opacity={0.35} />
        </mesh>
        <mesh position={[0.7, 0.2, 0.03]}>
          <ringGeometry args={[0.2, 0.24, 36]} />
          <meshBasicMaterial color="#FBBF24" />
        </mesh>
      </group>

      {/* Right Wall */}
      <mesh position={[4.4, 2.1, -0.8]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[7.5, 4.4]} />
        <meshStandardMaterial color="#1D2842" roughness={0.55} />
      </mesh>

      {/* Recessed Glowing Galaxy Ceiling Skylight (Image 1) */}
      <group position={[0, 4.15, -1.0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[10, 8]} />
          <meshStandardMaterial color="#12182B" roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.8, 3.6]} />
          {nebulaTexture ? (
            <meshBasicMaterial map={nebulaTexture} />
          ) : (
            <meshBasicMaterial color="#6D28D9" />
          )}
        </mesh>
        <mesh position={[0, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.3, 0.04, 12, 48]} />
          <meshBasicMaterial color="#38BDF8" />
        </mesh>
      </group>

      {/* Cozy-Futuristic Bed / Lounger on Left (Image 1) */}
      <group position={[-2.9, 0, 0.15]} rotation={[0, 0.12, 0]}>
        {/* Rounded Bed Base */}
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[2.1, 0.42, 1.45]} />
          <meshStandardMaterial color="#334155" roughness={0.65} />
        </mesh>
        {/* Soft Headboard */}
        <mesh position={[-0.95, 0.58, 0]}>
          <boxGeometry args={[0.22, 0.72, 1.48]} />
          <meshStandardMaterial color="#475569" roughness={0.7} />
        </mesh>
        {/* Plush Mattress & Blanket */}
        <mesh position={[0.05, 0.48, 0]}>
          <boxGeometry args={[1.85, 0.16, 1.32]} />
          <meshStandardMaterial color="#9D4EDD" roughness={0.85} />
        </mesh>
        {/* Two Pillows */}
        {[-0.36, 0.36].map((z, idx) => (
          <mesh key={idx} position={[-0.68, 0.62, z]} rotation={[0, 0, -0.15]}>
            <boxGeometry args={[0.36, 0.14, 0.48]} />
            <meshStandardMaterial color="#F1F5F9" roughness={0.8} />
          </mesh>
        ))}
        {/* Under-bed warm pink ambient glow */}
        <pointLight position={[0, 0.25, 0.9]} intensity={1.8} distance={4} color="#F472B6" />
      </group>
    </group>
  );
}
