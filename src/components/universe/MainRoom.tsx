"use client";

import { useMemo, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import GalaxyShader from "./GalaxyShader";

interface MainRoomProps {
  reducedMotion: boolean;
}

function createFoldedCurtainGeometry(width: number, height: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 32, 24);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const normY = (y + height / 2) / height;
    const gather = 1 - 0.12 * Math.exp(-Math.pow((normY - 0.35) * 4.2, 2));
    pos.setX(i, x * gather);
    const z =
      Math.sin((x / width) * Math.PI * 7) * 0.06 +
      Math.sin((x / width) * Math.PI * 3.5 + normY * 2.2) * 0.025;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

export default function MainRoom({ reducedMotion }: MainRoomProps) {
  const curtainLRef = useRef<THREE.Mesh>(null);
  const curtainRRef = useRef<THREE.Mesh>(null);

  // Warm honey-oak wood plank flooring texture
  const woodFloorTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#523A2E";
    ctx.fillRect(0, 0, 512, 512);

    const plankH = 64;
    for (let y = 0; y < 512; y += plankH) {
      const shade =
        (y / plankH) % 3 === 0
          ? "#5B4134"
          : (y / plankH) % 2 === 0
          ? "#4B352A"
          : "#543C30";
      ctx.fillStyle = shade;
      ctx.fillRect(0, y, 512, plankH - 2);
      ctx.fillStyle = "rgba(255, 232, 208, 0.05)";
      for (let g = 7; g < plankH - 4; g += 9) {
        ctx.fillRect(0, y + g, 512, 1.5);
      }
      ctx.fillStyle = "rgba(20, 12, 10, 0.32)";
      ctx.fillRect(0, y + plankH - 2, 512, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4.5, 4.5);
    return tex;
  }, []);

  // Soft round tufted cream & lavender area rug
  const rugTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#483C66";
    ctx.fillRect(0, 0, 256, 256);

    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.strokeStyle = "#F0A6CA";
    ctx.lineWidth = 7;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(128, 128, 96, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(250, 243, 232, 0.38)";
    ctx.lineWidth = 3;
    ctx.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Left Wall with LARGE Panoramic Architectural Window (x = -4.5)
  const leftWallGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-4.5, 0);
    shape.lineTo(4.5, 0);
    shape.lineTo(4.5, 4.2);
    shape.lineTo(-4.5, 4.2);
    shape.closePath();

    // Large window opening spanning z = -1.6 to +3.2 (in wall local coords)
    const hole = new THREE.Path();
    hole.moveTo(-1.8, 0.72);
    hole.lineTo(3.1, 0.72);
    hole.lineTo(3.1, 3.45);
    hole.lineTo(-1.8, 3.45);
    hole.closePath();
    shape.holes.push(hole);

    return new THREE.ExtrudeGeometry(shape, { depth: 0.28, bevelEnabled: false });
  }, []);

  // Ceiling with rectangular skylight oculus over the sleeping alcove
  const ceilingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-4.5, -4.5);
    shape.lineTo(4.5, -4.5);
    shape.lineTo(4.5, 4.5);
    shape.lineTo(-4.5, 4.5);
    shape.closePath();

    // Skylight opening over back-left bed area
    const hole = new THREE.Path();
    hole.moveTo(-3.4, -3.5);
    hole.lineTo(-0.9, -3.5);
    hole.lineTo(-0.9, -1.2);
    hole.lineTo(-3.4, -1.2);
    hole.closePath();
    shape.holes.push(hole);

    return new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  }, []);

  const curtainGeo = useMemo(() => createFoldedCurtainGeometry(1.05, 3.1), []);

  useEffect(() => {
    return () => {
      woodFloorTexture?.dispose();
      rugTexture?.dispose();
      leftWallGeo.dispose();
      ceilingGeo.dispose();
      curtainGeo.dispose();
    };
  }, [woodFloorTexture, rugTexture, leftWallGeo, ceilingGeo, curtainGeo]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (curtainLRef.current) {
      curtainLRef.current.rotation.z = Math.sin(t * 0.7) * 0.014;
    }
    if (curtainRRef.current) {
      curtainRRef.current.rotation.z = Math.sin(t * 0.7 + 1.1) * 0.014;
    }
  });

  return (
    <group>
      {/* ==================== WARM WOOD FLOOR & ROUND AREA RUG ==================== */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.2, 9.2]} />
        <meshStandardMaterial
          map={woodFloorTexture ?? undefined}
          roughness={0.55}
          metalness={0.06}
        />
      </mesh>

      {/* Cozy Round Tufted Area Rug */}
      <mesh position={[-0.25, 0.005, 0.15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.05, 56]} />
        <meshStandardMaterial
          map={rugTexture ?? undefined}
          roughness={0.94}
          metalness={0.0}
        />
      </mesh>

      {/* ==================== LEFT WALL WITH PANORAMIC NIGHT WINDOW ==================== */}
      <group position={[-4.5, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0, -0.28]} geometry={leftWallGeo} receiveShadow>
          <meshStandardMaterial color="#2A2545" roughness={0.68} metalness={0.06} />
        </mesh>

        {/* Warm Walnut Window Bench / Sill */}
        <RoundedBox
          args={[5.15, 0.1, 0.52]}
          radius={0.025}
          position={[0.65, 0.7, 0.08]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#614234" roughness={0.48} metalness={0.06} />
        </RoundedBox>

        {/* Potted Monstera / Indoor Plant on Window Sill */}
        <group position={[-0.55, 0.76, 0.12]}>
          <mesh position={[0, 0.11, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.08, 0.22, 16]} />
            <meshStandardMaterial color="#E09F87" roughness={0.75} />
          </mesh>
          {[
            [0, 0.3, 0, 0.17, 0.15],
            [-0.1, 0.26, 0.05, 0.13, 0.45],
            [0.1, 0.26, -0.04, 0.13, -0.45],
            [0.02, 0.36, 0.06, 0.11, 0.2],
          ].map(([px, py, pz, r, rz], idx) => (
            <mesh key={idx} position={[px, py, pz]} rotation={[0, idx * 1.1, rz]} castShadow>
              <sphereGeometry args={[r, 12, 12]} />
              <meshStandardMaterial color="#3F7D58" roughness={0.7} />
            </mesh>
          ))}
        </group>

        {/* Slender Dark Bronze Window Mullions */}
        {[-0.2, 1.5].map((x) => (
          <mesh key={x} position={[x, 2.08, -0.02]}>
            <boxGeometry args={[0.065, 2.76, 0.18]} />
            <meshStandardMaterial color="#3B2F4A" metalness={0.35} roughness={0.45} />
          </mesh>
        ))}

        {/* Subtle Interior Window Glass Reflection */}
        <mesh position={[0.65, 2.08, -0.02]}>
          <planeGeometry args={[4.9, 2.74]} />
          <meshPhysicalMaterial
            color="#C4B5FD"
            transparent
            opacity={0.07}
            roughness={0.08}
            metalness={0.15}
            reflectivity={0.65}
          />
        </mesh>

        {/* Curtain Rod */}
        <mesh position={[0.65, 3.62, 0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 5.6, 12]} />
          <meshStandardMaterial color="#4E362C" metalness={0.3} roughness={0.4} />
        </mesh>

        {/* Floor-Length Dusty-Lavender Curtains with Gentle Sway */}
        <mesh
          ref={curtainLRef}
          position={[-1.65, 2.08, 0.2]}
          geometry={curtainGeo}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#725B94"
            roughness={0.9}
            metalness={0.02}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh
          ref={curtainRRef}
          position={[2.95, 2.08, 0.2]}
          geometry={curtainGeo}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#725B94"
            roughness={0.9}
            metalness={0.02}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* ==================== BACK WALL (z = -4.5) WITH ARCHITECTURAL PANELING ==================== */}
      <group position={[0, 0, -4.5]}>
        <mesh position={[0, 2.1, 0]} receiveShadow>
          <planeGeometry args={[9.2, 4.2]} />
          <meshStandardMaterial color="#27223F" roughness={0.68} metalness={0.05} />
        </mesh>
        {/* Warm Wainscoting / Wood Slat Accent along Lower Back Wall */}
        <mesh position={[0, 0.52, 0.02]} receiveShadow>
          <boxGeometry args={[9.0, 1.04, 0.04]} />
          <meshStandardMaterial color="#3B2B3F" roughness={0.72} />
        </mesh>
        <mesh position={[0, 1.05, 0.04]}>
          <boxGeometry args={[9.0, 0.05, 0.06]} />
          <meshStandardMaterial color="#5C4033" roughness={0.5} />
        </mesh>
      </group>

      {/* ==================== RIGHT WALL (x = +4.5) & FRONT WALL (z = +4.5) ==================== */}
      <mesh position={[4.5, 2.1, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9.2, 4.2]} />
        <meshStandardMaterial color="#25203C" roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.1, 4.5]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[9.2, 4.2]} />
        <meshStandardMaterial color="#1D1930" roughness={0.75} />
      </mesh>

      {/* ==================== REDESIGNED TIMBER-BEAM CEILING & SKYLIGHT ==================== */}
      <group position={[0, 4.2, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} geometry={ceilingGeo} receiveShadow>
          <meshStandardMaterial color="#201C36" roughness={0.65} metalness={0.08} />
        </mesh>

        {/* Warm Oak Architectural Ceiling Beams */}
        {[-2.2, 0.2, 2.5].map((x) => (
          <mesh key={x} position={[x, -0.08, 0]} castShadow>
            <boxGeometry args={[0.16, 0.16, 9.0]} />
            <meshStandardMaterial color="#4E362C" roughness={0.58} />
          </mesh>
        ))}

        {/* Warm Cove LED Perimeter Trim around Skylight */}
        {[
          { pos: [-2.15, -0.02, -3.52] as [number, number, number], size: [2.56, 0.03, 0.04] as [number, number, number] },
          { pos: [-2.15, -0.02, -1.18] as [number, number, number], size: [2.56, 0.03, 0.04] as [number, number, number] },
          { pos: [-3.42, -0.02, -2.35] as [number, number, number], size: [0.04, 0.03, 2.34] as [number, number, number] },
          { pos: [-0.88, -0.02, -2.35] as [number, number, number], size: [0.04, 0.03, 2.34] as [number, number, number] },
        ].map((trim, idx) => (
          <mesh key={idx} position={trim.pos}>
            <boxGeometry args={trim.size} />
            <meshBasicMaterial color="#FDBA74" />
          </mesh>
        ))}

        {/* Animated Galaxy Skylight above the Sleeping Alcove */}
        <GalaxyShader
          position={[-2.15, 0.28, -2.35]}
          rotation={[Math.PI / 2, 0, 0]}
          args={[2.7, 2.5]}
          intensity={0.95}
          reducedMotion={reducedMotion}
        />
      </group>
    </group>
  );
}
