"use client";

import { useMemo, useEffect } from "react";
import { RoundedBox } from "@react-three/drei";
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
    const gather = 1 - 0.14 * Math.exp(-Math.pow((normY - 0.35) * 4.5, 2));
    pos.setX(i, x * gather);
    const z =
      Math.sin((x / width) * Math.PI * 7) * 0.055 +
      Math.sin((x / width) * Math.PI * 3.5 + normY * 2.2) * 0.025;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

export default function MainRoom({ reducedMotion }: MainRoomProps) {
  // Warm natural wood plank flooring texture
  const woodFloorTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#3E2C27";
    ctx.fillRect(0, 0, 512, 512);

    const plankH = 64;
    for (let y = 0; y < 512; y += plankH) {
      const shade = (y / plankH) % 3 === 0 ? "#47332D" : (y / plankH) % 2 === 0 ? "#3B2A25" : "#422F29";
      ctx.fillStyle = shade;
      ctx.fillRect(0, y, 512, plankH - 2);
      // Wood grain streaks
      ctx.fillStyle = "rgba(255, 225, 195, 0.04)";
      for (let g = 6; g < plankH - 4; g += 9) {
        ctx.fillRect(0, y + g, 512, 1.5);
      }
      ctx.fillStyle = "rgba(15, 10, 8, 0.35)";
      ctx.fillRect(0, y + plankH - 2, 512, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  }, []);

  // Soft woven area rug texture
  const rugTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#3A3154";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#F0A6CA";
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, 228, 228);
    ctx.strokeStyle = "rgba(250, 243, 232, 0.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, 208, 208);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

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

    return new THREE.ExtrudeGeometry(shape, { depth: 0.28, bevelEnabled: false });
  }, []);

  const ceilingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-4.6, -4.1);
    shape.lineTo(4.6, -4.1);
    shape.lineTo(4.6, 4.1);
    shape.lineTo(-4.6, 4.1);
    shape.closePath();

    const hole = new THREE.Path();
    hole.absarc(0, -0.35, 2.05, 0, Math.PI * 2, true);
    shape.holes.push(hole);

    return new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  }, []);

  const curtainGeo = useMemo(() => createFoldedCurtainGeometry(0.95, 2.6), []);

  useEffect(() => {
    return () => {
      woodFloorTexture?.dispose();
      rugTexture?.dispose();
      backWallGeo.dispose();
      ceilingGeo.dispose();
      curtainGeo.dispose();
    };
  }, [woodFloorTexture, rugTexture, backWallGeo, ceilingGeo, curtainGeo]);

  return (
    <group>
      {/* ==================== WARM WOOD FLOOR & WOVEN AREA RUG ==================== */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.2, 8.2]} />
        <meshStandardMaterial
          map={woodFloorTexture ?? undefined}
          roughness={0.58}
          metalness={0.08}
        />
      </mesh>

      {/* Cozy Woven Area Rug */}
      <mesh position={[-0.1, 0.004, -0.8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.4, 2.8]} />
        <meshStandardMaterial
          map={rugTexture ?? undefined}
          roughness={0.94}
          metalness={0.0}
        />
      </mesh>

      {/* ==================== BACK WALL & NIGHT SKY WINDOW ==================== */}
      <mesh position={[0, 0, -4.14]} geometry={backWallGeo} receiveShadow>
        <meshStandardMaterial color="#252946" roughness={0.68} metalness={0.08} />
      </mesh>

      {/* Warm Wall Sconces flanking the window */}
      {[-3.65, 3.65].map((x) => (
        <group key={x} position={[x, 2.3, -3.82]}>
          <mesh>
            <boxGeometry args={[0.12, 0.34, 0.06]} />
            <meshStandardMaterial color="#4A3A32" metalness={0.3} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.12, 0.035]}>
            <boxGeometry args={[0.08, 0.06, 0.02]} />
            <meshBasicMaterial color="#FDE68A" />
          </mesh>
          <pointLight position={[0, 0.18, 0.35]} intensity={1.35} distance={4.5} decay={2} color="#FDBA74" />
        </group>
      ))}

      <group position={[0, 0, -3.9]}>
        {/* Warm Wood Window Sill */}
        <RoundedBox args={[5.68, 0.08, 0.42]} radius={0.02} position={[0, 0.98, 0.05]} receiveShadow>
          <meshStandardMaterial color="#5C4033" roughness={0.52} metalness={0.08} />
        </RoundedBox>

        {/* Potted Indoor Plant on Window Sill (left-center) */}
        <group position={[-1.55, 1.02, 0.1]}>
          <mesh position={[0, 0.1, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.075, 0.2, 16]} />
            <meshStandardMaterial color="#D99B82" roughness={0.75} />
          </mesh>
          {[
            [0, 0.28, 0, 0.15, 0.25],
            [-0.08, 0.24, 0.04, 0.12, 0.4],
            [0.08, 0.24, -0.04, 0.12, -0.4],
          ].map(([px, py, pz, r, rz], idx) => (
            <mesh key={idx} position={[px, py, pz]} rotation={[0, idx * 1.1, rz]} castShadow>
              <sphereGeometry args={[r, 12, 12]} />
              <meshStandardMaterial color="#3B7A57" roughness={0.7} />
            </mesh>
          ))}
        </group>

        {/* Window Mullions */}
        {[-0.92, 0.92].map((x) => (
          <mesh key={x} position={[x, 2.18, 0]}>
            <boxGeometry args={[0.07, 2.36, 0.22]} />
            <meshStandardMaterial color="#3B2F4A" metalness={0.35} roughness={0.45} />
          </mesh>
        ))}

        {/* Observation Glass */}
        <mesh position={[0, 2.18, -0.02]}>
          <planeGeometry args={[5.5, 2.35]} />
          <meshPhysicalMaterial
            color="#C4B5FD"
            transparent
            opacity={0.05}
            roughness={0.08}
            metalness={0.1}
          />
        </mesh>

        {/* Soft Cream-Lavender Folded Curtains */}
        <mesh position={[-2.52, 2.15, 0.2]} geometry={curtainGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#6A5387"
            roughness={0.92}
            metalness={0.02}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[2.52, 2.15, 0.2]} geometry={curtainGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#6A5387"
            roughness={0.92}
            metalness={0.02}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* ==================== LEFT, RIGHT & FRONT WALLS ==================== */}
      <group position={[-4.5, 2.05, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh receiveShadow>
          <planeGeometry args={[8.2, 4.1]} />
          <meshStandardMaterial color="#212540" roughness={0.7} metalness={0.08} />
        </mesh>
        {/* Warm Wood Bookshelf Unit */}
        <group position={[1.85, -0.1, 0.22]}>
          <RoundedBox args={[1.45, 2.6, 0.36]} radius={0.02} castShadow receiveShadow>
            <meshStandardMaterial color="#4E362C" roughness={0.58} metalness={0.08} />
          </RoundedBox>
          {[-0.85, -0.25, 0.35, 0.95].map((y, idx) => (
            <group key={y} position={[0, y, 0.04]}>
              <mesh>
                <boxGeometry args={[1.32, 0.04, 0.32]} />
                <meshStandardMaterial color="#65473A" roughness={0.5} />
              </mesh>
              {Array.from({ length: 4 }).map((__, bIdx) => (
                <mesh key={bIdx} position={[-0.44 + bIdx * 0.14, 0.14, 0]} castShadow>
                  <boxGeometry args={[0.09, 0.24 + (bIdx % 2) * 0.04, 0.22]} />
                  <meshStandardMaterial
                    color={["#B8A9E8", "#F0A6CA", "#FDBA74", "#475569"][(idx + bIdx) % 4]}
                    roughness={0.75}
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
          <meshStandardMaterial color="#212540" roughness={0.7} metalness={0.08} />
        </mesh>
        {/* Framed Poster Art on Right Wall */}
        <group position={[1.5, 0.35, 0.04]}>
          <RoundedBox args={[0.76, 1.0, 0.04]} radius={0.01}>
            <meshStandardMaterial color="#4E362C" roughness={0.55} />
          </RoundedBox>
          <mesh position={[0, 0, 0.024]}>
            <planeGeometry args={[0.64, 0.88]} />
            <meshBasicMaterial color="#3B2E58" />
          </mesh>
          <mesh position={[0, 0.06, 0.028]}>
            <circleGeometry args={[0.18, 28]} />
            <meshBasicMaterial color="#FDBA74" />
          </mesh>
        </group>
      </group>

      {/* Front wall behind camera */}
      <mesh position={[0, 2.05, 4.1]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[9.2, 4.1]} />
        <meshStandardMaterial color="#1A1E36" roughness={0.75} />
      </mesh>

      {/* Perimeter Warm Wood Skirting / Baseboard */}
      <mesh position={[0, 0.06, -3.96]}>
        <boxGeometry args={[9.0, 0.12, 0.06]} />
        <meshStandardMaterial color="#4E362C" roughness={0.55} />
      </mesh>

      {/* ==================== STEPPED RECESSED CELESTIAL CEILING ==================== */}
      <group position={[0, 4.05, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} geometry={ceilingGeo} receiveShadow>
          <meshStandardMaterial color="#1B1F38" roughness={0.62} metalness={0.12} />
        </mesh>
        <mesh position={[0, -0.02, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.22, 0.08, 16, 64]} />
          <meshStandardMaterial color="#2E3254" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.05, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.04, 0.02, 12, 64]} />
          <meshBasicMaterial color="#F0A6CA" />
        </mesh>
        <GalaxyShader
          position={[0, 0.36, -0.35]}
          rotation={[Math.PI / 2, 0, 0]}
          args={[4.2, 4.2]}
          isCircle
          circleRadius={2.06}
          intensity={0.95}
          reducedMotion={reducedMotion}
        />
      </group>
    </group>
  );
}
