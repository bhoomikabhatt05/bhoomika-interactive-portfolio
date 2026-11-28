"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SpaceEnvironmentProps {
  reducedMotion: boolean;
  isTablet: boolean;
}

export default function SpaceEnvironment({
  reducedMotion,
  isTablet,
}: SpaceEnvironmentProps) {
  const starsRef = useRef<THREE.Points>(null);
  const galaxyRef = useRef<THREE.Mesh>(null);

  // Procedural swirling Milky Way / Galaxy Nebula texture visible through the porthole
  const galaxyTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#040714";
    ctx.fillRect(0, 0, 1024, 1024);

    // Outer deep cyan-indigo nebula wash
    const bgGrad = ctx.createRadialGradient(512, 512, 40, 512, 512, 500);
    bgGrad.addColorStop(0, "rgba(255, 230, 170, 0.95)");
    bgGrad.addColorStop(0.14, "rgba(255, 79, 216, 0.78)");
    bgGrad.addColorStop(0.35, "rgba(0, 229, 255, 0.45)");
    bgGrad.addColorStop(0.65, "rgba(30, 27, 75, 0.55)");
    bgGrad.addColorStop(1, "rgba(4, 7, 20, 1)");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Spiral galaxy arms
    ctx.save();
    ctx.translate(512, 512);
    for (let arm = 0; arm < 3; arm++) {
      ctx.rotate((Math.PI * 2) / 3);
      for (let i = 0; i < 160; i++) {
        const angle = i * 0.045;
        const dist = 18 + i * 2.7;
        const x = Math.cos(angle) * dist;
        const y = Math.sin(angle) * dist * 0.78;
        const radius = 14 + (i % 7) * 5;
        const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
        if (i % 2 === 0) {
          g.addColorStop(0, "rgba(0, 229, 255, 0.16)");
        } else {
          g.addColorStop(0, "rgba(255, 79, 216, 0.14)");
        }
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Crisp stars
    for (let i = 0; i < 650; i++) {
      const s1 = Math.sin(i * 19.31) * 43758.5453;
      const s2 = Math.sin(i * 73.17) * 43758.5453;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const r = (i % 5 === 0 ? 2.1 : 1.0);
      ctx.fillStyle = i % 7 === 0 ? "#00E5FF" : i % 11 === 0 ? "#FF4FD8" : "#FFFFFF";
      ctx.globalAlpha = 0.4 + (i % 6) * 0.1;
      ctx.beginPath();
      ctx.arc(rx * 1024, ry * 1024, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      galaxyTexture?.dispose();
    };
  }, [galaxyTexture]);

  const starCount = isTablet ? 260 : 520;
  const starPositions = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      pos[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 22;
      pos[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.2) * 14;
      pos[i * 3 + 2] = -4.5 - (s3 - Math.floor(s3)) * 12;
    }
    return pos;
  }, [starCount]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (galaxyRef.current) {
      galaxyRef.current.rotation.z += delta * 0.025;
    }
    if (starsRef.current) {
      starsRef.current.rotation.z -= delta * 0.008;
    }
  });

  return (
    <group>
      <color attach="background" args={["#040714"]} />
      <fog attach="fog" args={["#050816", 9, 26]} />

      {/* Well-lit cabin + dramatic cyan/magenta/amber lighting */}
      <hemisphereLight args={["#93C5FD", "#1E293B", 1.45]} />
      <directionalLight position={[2, 6, 5]} intensity={1.65} color="#F8FAFC" />
      <pointLight position={[-3.0, 2.4, 1.4]} intensity={4.0} distance={14} color="#00E5FF" />
      <pointLight position={[3.0, 2.4, 1.4]} intensity={4.0} distance={14} color="#FF4FD8" />
      <pointLight position={[0, 2.2, -2.6]} intensity={4.5} distance={14} color="#A855F7" />
      <pointLight position={[0, 1.6, 1.6]} intensity={2.4} distance={10} color="#E0F2FE" />

      {/* Swirling Galaxy Backdrop behind the Porthole */}
      <mesh ref={galaxyRef} position={[0, 2.0, -7.8]}>
        <planeGeometry args={[18, 18]} />
        {galaxyTexture ? (
          <meshBasicMaterial map={galaxyTexture} />
        ) : (
          <meshBasicMaterial color="#0D1326" />
        )}
      </mesh>

      {/* Deep space stars */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.055} color="#FFFFFF" transparent opacity={0.85} />
      </points>

      {/* Distant ringed planet floating outside the porthole */}
      <group position={[1.4, 1.85, -4.8]}>
        <mesh>
          <sphereGeometry args={[0.42, 28, 28]} />
          <meshStandardMaterial
            color="#A855F7"
            emissive="#FF4FD8"
            emissiveIntensity={0.35}
            roughness={0.35}
          />
        </mesh>
        <mesh rotation={[Math.PI * 0.38, 0.25, 0.2]}>
          <torusGeometry args={[0.72, 0.022, 12, 48]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
      </group>
    </group>
  );
}
