"use client";

import { useMemo, useEffect } from "react";
import { MeshReflectorMaterial, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import GalaxyShader from "./GalaxyShader";

interface MainRoomProps {
  reducedMotion: boolean;
}

function createFoldedCurtainGeometry(width: number, height: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 36, 24);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const normY = (y + height / 2) / height;
    // Soft tie-back waist gather around lower third
    const gather = 1 - 0.14 * Math.exp(-Math.pow((normY - 0.35) * 4.5, 2));
    pos.setX(i, x * gather);
    // Natural vertical drapery folds
    const z =
      Math.sin((x / width) * Math.PI * 7) * 0.055 +
      Math.sin((x / width) * Math.PI * 3.5 + normY * 2.2) * 0.025;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

export default function MainRoom({ reducedMotion }: MainRoomProps) {
  // Architectural tile grid texture for floor
  const tileTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#16182D";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "rgba(180, 175, 230, 0.08)";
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

  // Continuous Back Wall with true rectangular panoramic window cutout
  const backWallGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-4.6, 0);
    shape.lineTo(4.6, 0);
    shape.lineTo(4.6, 4.1);
    shape.lineTo(-4.6, 4.1);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-2.75, 1.0);
    hole.lineTo(2.75, 1.0);
    hole.lineTo(2.75, 3.35);
    hole.lineTo(-2.75, 3.35);
    hole.closePath();
    shape.holes.push(hole);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: false,
    });
  }, []);

  // Continuous Ceiling with true circular recessed skylight cutout
  const ceilingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-4.6, -4.1);
    shape.lineTo(4.6, -4.1);
    shape.lineTo(4.6, 4.1);
    shape.lineTo(-4.6, 4.1);
    shape.closePath();

    const hole = new THREE.Path();
    hole.absarc(0, -0.35, 2.15, 0, Math.PI * 2, true);
    shape.holes.push(hole);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: false,
    });
  }, []);

  const curtainGeo = useMemo(() => createFoldedCurtainGeometry(0.95, 2.6), []);

  useEffect(() => {
    return () => {
      tileTexture?.dispose();
      backWallGeo.dispose();
      ceilingGeo.dispose();
      curtainGeo.dispose();
    };
  }, [tileTexture, backWallGeo, ceilingGeo, curtainGeo]);

  return (
    <group>
      {/* ==================== FLOOR ==================== */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.2, 8.2]} />
        <MeshReflectorMaterial
          blur={[320, 100]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={1.15}
          roughness={0.34}
          depthScale={0.8}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#181B32"
          metalness={0.45}
          mirror={0.38}
          map={tileTexture ?? undefined}
        />
      </mesh>

      {/* ==================== CONTINUOUS BACK WALL & PANORAMIC WINDOW ==================== */}
      <mesh position={[0, 0, -4.14]} geometry={backWallGeo} receiveShadow>
        <meshStandardMaterial color="#2A2D4C" roughness={0.58} metalness={0.12} />
      </mesh>

      {/* Architectural wall sconces flanking the panoramic curtains */}
      {[-3.65, 3.65].map((x) => (
        <group key={x} position={[x, 2.3, -3.82]}>
          <mesh>
            <boxGeometry args={[0.12, 0.34, 0.06]} />
            <meshStandardMaterial color="#3B3F66" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.14, 0.03]}>
            <boxGeometry args={[0.08, 0.04, 0.02]} />
            <meshBasicMaterial color="#E9D5FF" />
          </mesh>
          <pointLight position={[0, 0.2, 0.35]} intensity={1.4} distance={4.5} decay={2} color="#C084FC" />
        </group>
      ))}

      <group position={[0, 0, -3.9]}>
        {/* Architectural Window Sill Ledge */}
        <RoundedBox args={[5.68, 0.08, 0.42]} radius={0.02} position={[0, 0.98, 0.05]} receiveShadow>
          <meshStandardMaterial color="#272A47" roughness={0.4} metalness={0.35} />
        </RoundedBox>
        {/* Subtle blue indirect cove light along window sill */}
        <mesh position={[0, 1.03, 0.22]}>
          <boxGeometry args={[5.45, 0.015, 0.015]} />
          <meshBasicMaterial color="#60A5FA" />
        </mesh>

        {/* 3-Bay Architectural Mullions */}
        {[-0.92, 0.92].map((x) => (
          <mesh key={x} position={[x, 2.18, 0]}>
            <boxGeometry args={[0.07, 2.36, 0.22]} />
            <meshStandardMaterial color="#252845" metalness={0.55} roughness={0.35} />
          </mesh>
        ))}

        {/* Tinted Observation Glass */}
        <mesh position={[0, 2.18, -0.02]}>
          <planeGeometry args={[5.5, 2.35]} />
          <meshPhysicalMaterial
            color="#93C5FD"
            transparent
            opacity={0.06}
            roughness={0.08}
            metalness={0.1}
          />
        </mesh>

        {/* Sculpted Folded Curtains flanking the Panoramic Window */}
        <mesh position={[-2.52, 2.15, 0.2]} geometry={curtainGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#4B286D"
            roughness={0.9}
            metalness={0.02}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[2.52, 2.15, 0.2]} geometry={curtainGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#3E2563"
            roughness={0.9}
            metalness={0.02}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* ==================== LEFT, RIGHT & FRONT ENCLOSING WALLS ==================== */}
      {/* Left wall + Built-in Bookshelf */}
      <group position={[-4.5, 2.05, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh receiveShadow>
          <planeGeometry args={[8.2, 4.1]} />
          <meshStandardMaterial color="#191B30" roughness={0.65} metalness={0.15} />
        </mesh>
        {[-2.8, -1.0, 0.8, 2.6].map((x) => (
          <mesh key={x} position={[x, 0, 0.04]} receiveShadow>
            <boxGeometry args={[0.1, 4.1, 0.08]} />
            <meshStandardMaterial color="#232645" roughness={0.5} metalness={0.25} />
          </mesh>
        ))}
        {/* Built-in Bookshelf Unit */}
        <group position={[1.85, -0.1, 0.22]}>
          <RoundedBox args={[1.45, 2.6, 0.36]} radius={0.02} castShadow receiveShadow>
            <meshStandardMaterial color="#22243E" roughness={0.55} metalness={0.2} />
          </RoundedBox>
          {[-0.85, -0.25, 0.35, 0.95].map((y, idx) => (
            <group key={y} position={[0, y, 0.04]}>
              <mesh>
                <boxGeometry args={[1.32, 0.04, 0.32]} />
                <meshStandardMaterial color="#2E3154" roughness={0.45} />
              </mesh>
              {Array.from({ length: 4 }).map((__, bIdx) => (
                <mesh key={bIdx} position={[-0.44 + bIdx * 0.14, 0.14, 0]} castShadow>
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

      {/* Right wall */}
      <group position={[4.5, 2.05, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh receiveShadow>
          <planeGeometry args={[8.2, 4.1]} />
          <meshStandardMaterial color="#191B30" roughness={0.65} metalness={0.18} />
        </mesh>
        {[-2.6, -0.9, 0.9, 2.6].map((x) => (
          <mesh key={x} position={[x, 0, 0.04]} receiveShadow>
            <boxGeometry args={[0.1, 4.1, 0.08]} />
            <meshStandardMaterial color="#232645" roughness={0.5} metalness={0.25} />
          </mesh>
        ))}
        <mesh position={[0, 0.55, 0.03]}>
          <boxGeometry args={[3.4, 0.02, 0.02]} />
          <meshBasicMaterial color="#38BDF8" />
        </mesh>
      </group>

      {/* Front wall behind camera so 360/orbit never sees outside void */}
      <mesh position={[0, 2.05, 4.1]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[9.2, 4.1]} />
        <meshStandardMaterial color="#15172A" roughness={0.7} />
      </mesh>

      {/* Perimeter Baseboard Molding */}
      <mesh position={[0, 0.06, -3.96]}>
        <boxGeometry args={[9.0, 0.12, 0.06]} />
        <meshStandardMaterial color="#252845" roughness={0.45} />
      </mesh>

      {/* ==================== STEPPED RECESSED GALAXY CEILING INSTALLATION ==================== */}
      <group position={[0, 4.05, 0]}>
        {/* Continuous ceiling slab with circular cutout */}
        <mesh rotation={[Math.PI / 2, 0, 0]} geometry={ceilingGeo} receiveShadow>
          <meshStandardMaterial color="#16172B" roughness={0.58} metalness={0.22} />
        </mesh>

        {/* Concentric stepped architectural cove moldings */}
        <mesh position={[0, -0.02, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.32, 0.08, 16, 64]} />
          <meshStandardMaterial color="#2B2C4D" roughness={0.45} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.14, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.16, 0.07, 16, 64]} />
          <meshStandardMaterial color="#252644" roughness={0.45} metalness={0.3} />
        </mesh>

        {/* Recessed circular drum wall */}
        <mesh position={[0, 0.22, -0.35]}>
          <cylinderGeometry args={[2.18, 2.18, 0.45, 64, 1, true]} />
          <meshStandardMaterial
            color="#1E1F3A"
            roughness={0.5}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Indirect violet-lavender cove LED tucked inside the architectural recess */}
        <mesh position={[0, 0.05, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.14, 0.02, 12, 64]} />
          <meshBasicMaterial color="#C084FC" />
        </mesh>

        {/* Recessed Celestial Galaxy Shader inside the ceiling dome */}
        <GalaxyShader
          position={[0, 0.42, -0.35]}
          rotation={[Math.PI / 2, 0, 0]}
          args={[4.4, 4.4]}
          isCircle
          circleRadius={2.16}
          intensity={1.08}
          reducedMotion={reducedMotion}
        />
      </group>
    </group>
  );
}
