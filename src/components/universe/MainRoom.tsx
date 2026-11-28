"use client";

import { useMemo, useEffect } from "react";
import { MeshReflectorMaterial, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import GalaxyShader from "./GalaxyShader";

interface MainRoomProps {
  reducedMotion: boolean;
}

export default function MainRoom({ reducedMotion }: MainRoomProps) {
  // Subtle procedural architectural tile grid bump/color map for the floor
  const tileTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#141628";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "rgba(180, 170, 220, 0.08)";
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 128) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 5);
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      tileTexture?.dispose();
    };
  }, [tileTexture]);

  return (
    <group>
      {/* ==================== FLOOR ==================== */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10.5, 9.5]} />
        <MeshReflectorMaterial
          blur={[320, 100]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={1.15}
          roughness={0.36}
          depthScale={0.8}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#17192E"
          metalness={0.45}
          mirror={0.38}
          map={tileTexture ?? undefined}
        />
      </mesh>

      {/* ==================== BACK WALL & PANORAMIC OBSERVATION WINDOW ==================== */}
      <group position={[0, 2.05, -3.9]}>
        {/* Left & Right wall pillars framing the panoramic window */}
        <mesh position={[-3.85, 0, 0]} receiveShadow>
          <boxGeometry args={[2.1, 4.2, 0.32]} />
          <meshStandardMaterial color="#1A1B30" roughness={0.62} metalness={0.18} />
        </mesh>
        <mesh position={[3.85, 0, 0]} receiveShadow>
          <boxGeometry args={[2.1, 4.2, 0.32]} />
          <meshStandardMaterial color="#1A1B30" roughness={0.62} metalness={0.18} />
        </mesh>

        {/* Top header & bottom sill around the panoramic window */}
        <mesh position={[0, 1.72, 0]} receiveShadow>
          <boxGeometry args={[5.8, 0.76, 0.32]} />
          <meshStandardMaterial color="#1A1B30" roughness={0.62} metalness={0.18} />
        </mesh>
        <mesh position={[0, -1.58, 0]} receiveShadow>
          <boxGeometry args={[5.8, 0.96, 0.36]} />
          <meshStandardMaterial color="#1E2038" roughness={0.55} metalness={0.22} />
        </mesh>

        {/* Architectural Window Sill Ledge */}
        <RoundedBox args={[5.7, 0.08, 0.48]} radius={0.02} position={[0, -1.08, 0.06]} receiveShadow>
          <meshStandardMaterial color="#272A46" roughness={0.4} metalness={0.35} />
        </RoundedBox>

        {/* Subtle blue indirect cove light along window sill */}
        <mesh position={[0, -1.03, 0.25]}>
          <boxGeometry args={[5.4, 0.015, 0.015]} />
          <meshBasicMaterial color="#60A5FA" />
        </mesh>

        {/* 3-Bay Architectural Window Mullions */}
        {[-0.95, 0.95].map((x) => (
          <mesh key={x} position={[x, 0.14, 0]}>
            <boxGeometry args={[0.07, 2.45, 0.18]} />
            <meshStandardMaterial color="#262944" metalness={0.55} roughness={0.35} />
          </mesh>
        ))}

        {/* Tinted Observation Glass */}
        <mesh position={[0, 0.14, -0.02]}>
          <planeGeometry args={[5.6, 2.45]} />
          <meshPhysicalMaterial
            color="#93C5FD"
            transparent
            opacity={0.06}
            roughness={0.08}
            metalness={0.1}
          />
        </mesh>

        {/* Realistic Folded Curtains flanking the Panoramic Window (Reference 1) */}
        {[-2.55, 2.55].map((sideX, sIdx) => (
          <group key={sideX} position={[sideX, 0.12, 0.22]}>
            {Array.from({ length: 6 }).map((_, fIdx) => {
              const offset = (fIdx - 2.5) * 0.11;
              const zCurve = Math.sin(fIdx * 1.3) * 0.045;
              return (
                <mesh
                  key={fIdx}
                  position={[offset, 0, zCurve]}
                  castShadow
                  receiveShadow
                >
                  <cylinderGeometry args={[0.065, 0.08, 2.65, 14]} />
                  <meshStandardMaterial
                    color={sIdx === 0 ? "#4C2A6A" : "#3E265E"}
                    roughness={0.88}
                    metalness={0.04}
                  />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>

      {/* ==================== LEFT & RIGHT ARCHITECTURAL WALLS ==================== */}
      {/* Left wall with subtle recessed shelving alcove */}
      <group position={[-4.6, 2.05, -0.3]} rotation={[0, Math.PI / 2, 0]}>
        <mesh receiveShadow>
          <planeGeometry args={[7.8, 4.2]} />
          <meshStandardMaterial color="#18192D" roughness={0.68} metalness={0.15} />
        </mesh>
        {/* Subtle vertical architectural wall ribs */}
        {[-2.6, -0.8, 1.0, 2.8].map((x) => (
          <mesh key={x} position={[x, 0, 0.04]} receiveShadow>
            <boxGeometry args={[0.12, 4.1, 0.08]} />
            <meshStandardMaterial color="#232542" roughness={0.5} metalness={0.25} />
          </mesh>
        ))}
        {/* Built-in Bookshelf Unit (Reference 1 left side) */}
        <group position={[1.9, -0.1, 0.22]}>
          <RoundedBox args={[1.4, 2.6, 0.36]} radius={0.02} castShadow receiveShadow>
            <meshStandardMaterial color="#22243E" roughness={0.55} metalness={0.2} />
          </RoundedBox>
          {[-0.85, -0.25, 0.35, 0.95].map((y, idx) => (
            <group key={y} position={[0, y, 0.04]}>
              <mesh>
                <boxGeometry args={[1.28, 0.04, 0.32]} />
                <meshStandardMaterial color="#2E3154" roughness={0.45} />
              </mesh>
              {/* Books on shelf */}
              {Array.from({ length: 4 }).map((__, bIdx) => (
                <mesh
                  key={bIdx}
                  position={[-0.42 + bIdx * 0.14, 0.14, 0]}
                  castShadow
                >
                  <boxGeometry args={[0.09, 0.24 + (bIdx % 2) * 0.04, 0.22]} />
                  <meshStandardMaterial
                    color={["#4C1D95", "#1E3A8A", "#831843", "#334155"][(idx + bIdx) % 4]}
                    roughness={0.7}
                  />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      </group>

      {/* Right wall with acoustic panels & subtle LED strip */}
      <group position={[4.6, 2.05, -0.3]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh receiveShadow>
          <planeGeometry args={[7.8, 4.2]} />
          <meshStandardMaterial color="#181A2E" roughness={0.65} metalness={0.18} />
        </mesh>
        {[-2.4, -0.8, 0.8, 2.4].map((x) => (
          <mesh key={x} position={[x, 0, 0.04]} receiveShadow>
            <boxGeometry args={[0.12, 4.1, 0.08]} />
            <meshStandardMaterial color="#232645" roughness={0.5} metalness={0.25} />
          </mesh>
        ))}
        {/* Subtle horizontal LED accent behind desk */}
        <mesh position={[0, 0.55, 0.03]}>
          <boxGeometry args={[3.4, 0.02, 0.02]} />
          <meshBasicMaterial color="#38BDF8" />
        </mesh>
      </group>

      {/* ==================== CEILING WITH RECESSED CIRCULAR GALAXY SKYLIGHT (Reference 1 & 2) ==================== */}
      <group position={[0, 4.1, -0.5]}>
        {/* Outer ceiling frame */}
        <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <ringGeometry args={[2.15, 7.2, 64]} />
          <meshStandardMaterial color="#16172B" roughness={0.58} metalness={0.22} />
        </mesh>

        {/* Beveled recessed ceiling cove ring */}
        <mesh position={[0, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.18, 0.1, 16, 64]} />
          <meshStandardMaterial color="#2A2B4A" roughness={0.45} metalness={0.35} />
        </mesh>

        {/* Soft indirect violet-lavender cove LED */}
        <mesh position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.12, 0.02, 12, 64]} />
          <meshBasicMaterial color="#C084FC" />
        </mesh>

        {/* Recessed Celestial Galaxy Dome Shader */}
        <GalaxyShader
          position={[0, 0.04, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          args={[4.4, 4.4]}
          isCircle
          circleRadius={2.15}
          intensity={1.05}
          reducedMotion={reducedMotion}
        />
      </group>
    </group>
  );
}
