"use client";

import { useMemo, useEffect, useState } from "react";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { PanelType } from "./types";
import { createLinenTexture } from "./roomMaterials";

interface BedroomAreaProps {
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
}

function createPillowGeometry(w: number, h: number, d: number): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, h, d, 20, 10, 20);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = x / (w / 2);
    const nz = z / (d / 2);
    const puff = Math.cos(nx * Math.PI * 0.48) * Math.cos(nz * Math.PI * 0.48);
    const pinch = 1 - 0.18 * (nx * nx * nz * nz);
    pos.setY(i, y * (0.42 + 0.88 * puff) * pinch);
  }
  geo.computeVertexNormals();
  return geo;
}

function createDuvetGeometry(w: number, h: number, d: number): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, h, d, 26, 8, 26);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = x / (w / 2);
    const nz = z / (d / 2);
    const edgeDrop = Math.pow(Math.max(0, Math.abs(nx) - 0.72) / 0.28, 2) * 0.1;
    const wrinkle = Math.sin(nx * 5 + nz * 8) * 0.011;
    pos.setY(i, y - edgeDrop + (y > 0 ? wrinkle : 0));
  }
  geo.computeVertexNormals();
  return geo;
}

function createCeramicLampBaseGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.075, 0.0),
    new THREE.Vector2(0.095, 0.05),
    new THREE.Vector2(0.085, 0.12),
    new THREE.Vector2(0.04, 0.19),
    new THREE.Vector2(0.025, 0.24),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

function createPleatedShadeGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.15, 0.0),
    new THREE.Vector2(0.11, 0.18),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

function createTaperedLegGeometry(height: number): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.015, 0.0),
    new THREE.Vector2(0.028, height),
  ];
  return new THREE.LatheGeometry(pts, 14);
}

function createDogBedBolsterGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.28, 0.0),
    new THREE.Vector2(0.42, 0.0),
    new THREE.Vector2(0.45, 0.06),
    new THREE.Vector2(0.42, 0.12),
    new THREE.Vector2(0.35, 0.13),
    new THREE.Vector2(0.29, 0.06),
    new THREE.Vector2(0.0, 0.05),
  ];
  return new THREE.LatheGeometry(pts, 36);
}

export default function BedroomArea({ onSelectPanel }: BedroomAreaProps) {
  const [hoveredAbout, setHoveredAbout] = useState(false);

  const linenBump = useMemo(() => createLinenTexture(), []);
  const pillowBackGeo = useMemo(() => createPillowGeometry(0.62, 0.16, 0.42), []);
  const pillowFrontGeo = useMemo(() => createPillowGeometry(0.46, 0.14, 0.32), []);
  const duvetGeo = useMemo(() => createDuvetGeometry(1.66, 0.24, 1.54), []);
  const lampBaseGeo = useMemo(() => createCeramicLampBaseGeometry(), []);
  const lampShadeGeo = useMemo(() => createPleatedShadeGeometry(), []);
  const bedLegGeo = useMemo(() => createTaperedLegGeometry(0.14), []);
  const chairLegGeo = useMemo(() => createTaperedLegGeometry(0.22), []);
  const dogBedGeo = useMemo(() => createDogBedBolsterGeometry(), []);

  const floorLampArmGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.03, 0),
      new THREE.Vector3(0, 1.35, 0),
      new THREE.Vector3(0.06, 1.72, 0.05),
      new THREE.Vector3(0.22, 1.82, 0.14),
      new THREE.Vector3(0.28, 1.72, 0.18),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.015, 10, false);
  }, []);

  const aboutPosterTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Warm cream gallery matboard
    ctx.fillStyle = "#EAE0D2";
    ctx.fillRect(0, 0, 480, 600);

    // Inner art print
    ctx.fillStyle = "#1E1B2E";
    ctx.fillRect(36, 36, 408, 528);

    // Retro 90s anime twilight sunset horizon
    const grad = ctx.createLinearGradient(36, 36, 36, 360);
    grad.addColorStop(0, "#1D2442");
    grad.addColorStop(0.55, "#4E3352");
    grad.addColorStop(1, "#C87A70");
    ctx.fillStyle = grad;
    ctx.fillRect(48, 48, 384, 290);

    ctx.fillStyle = "#FFE5B4";
    ctx.beginPath();
    ctx.arc(240, 195, 58, 0, Math.PI * 2);
    ctx.fill();

    // Silhouette hills
    ctx.fillStyle = "#171424";
    ctx.beginPath();
    ctx.moveTo(48, 338);
    ctx.quadraticCurveTo(160, 265, 270, 315);
    ctx.quadraticCurveTo(360, 280, 432, 325);
    ctx.lineTo(432, 338);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FAF3E8";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("BHOOMIKA BHATT", 56, 400);
    ctx.fillStyle = "#D4A373";
    ctx.font = "16px monospace";
    ctx.fillText("B.Tech CSE · Expected 2027", 56, 434);
    ctx.fillStyle = "#C8BED8";
    ctx.font = "15px sans-serif";
    ctx.fillText("iOS & Software Engineering", 56, 466);
    ctx.fillStyle = "#E8A4C4";
    ctx.font = "13px monospace";
    ctx.fillText("Click frame to open About Me ->", 56, 518);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      linenBump?.dispose();
      pillowBackGeo.dispose();
      pillowFrontGeo.dispose();
      duvetGeo.dispose();
      lampBaseGeo.dispose();
      lampShadeGeo.dispose();
      bedLegGeo.dispose();
      chairLegGeo.dispose();
      dogBedGeo.dispose();
      floorLampArmGeo.dispose();
      aboutPosterTexture?.dispose();
      document.body.style.cursor = "auto";
    };
  }, [
    linenBump,
    pillowBackGeo,
    pillowFrontGeo,
    duvetGeo,
    lampBaseGeo,
    lampShadeGeo,
    bedLegGeo,
    chairLegGeo,
    dogBedGeo,
    floorLampArmGeo,
    aboutPosterTexture,
  ]);

  return (
    <group>
      {/* ==================== CONTEMPORARY WALNUT & LINEN BED (Back-Left) ==================== */}
      <group position={[-2.45, 0, -2.95]}>
        {/* 4 Tapered Walnut Legs */}
        {[
          [-0.82, 0, -1.08],
          [0.82, 0, -1.08],
          [-0.82, 0, 1.08],
          [0.82, 0, 1.08],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} geometry={bedLegGeo} castShadow>
            <meshStandardMaterial color="#3E2820" roughness={0.48} />
          </mesh>
        ))}

        {/* Walnut Platform Frame */}
        <RoundedBox
          args={[1.82, 0.16, 2.36]}
          radius={0.03}
          position={[0, 0.21, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#4A3228" roughness={0.48} metalness={0.05} />
        </RoundedBox>

        {/* Tufted Linen Headboard with Walnut Surround */}
        <RoundedBox
          args={[1.92, 0.96, 0.14]}
          radius={0.035}
          position={[0, 0.62, -1.14]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#4A3228" roughness={0.5} />
        </RoundedBox>
        {[-0.44, 0.44].map((hx) => (
          <RoundedBox
            key={hx}
            args={[0.84, 0.8, 0.08]}
            radius={0.04}
            position={[hx, 0.64, -1.05]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#DDD3C8"
              bumpMap={linenBump ?? undefined}
              bumpScale={0.015}
              roughness={0.88}
              sheen={0.35}
              sheenColor="#FAF3E8"
            />
          </RoundedBox>
        ))}

        {/* Tailored Cream Mattress */}
        <RoundedBox
          args={[1.64, 0.22, 2.12]}
          radius={0.05}
          position={[0, 0.39, 0.04]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#F4ECE1"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.01}
            roughness={0.86}
          />
        </RoundedBox>

        {/* Draped Muted Lavender-Plum Linen Duvet */}
        <mesh position={[0, 0.44, 0.34]} geometry={duvetGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#695882"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.018}
            roughness={0.88}
            sheen={0.45}
            sheenColor="#C5B8DF"
          />
        </mesh>

        {/* Folded Dusty-Burgundy Throw Blanket */}
        <RoundedBox
          args={[1.7, 0.24, 0.58]}
          radius={0.05}
          position={[0, 0.45, 0.78]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#8B4A5E"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.016}
            roughness={0.9}
            sheen={0.4}
            sheenColor="#E6B2C2"
          />
        </RoundedBox>

        {/* 4 Layered Pillows */}
        {[-0.42, 0.42].map((x, idx) => (
          <group key={idx}>
            <mesh
              position={[x, 0.58, -0.78]}
              rotation={[0.42, 0, 0]}
              geometry={pillowBackGeo}
              castShadow
            >
              <meshPhysicalMaterial color="#F4ECE1" bumpMap={linenBump ?? undefined} bumpScale={0.012} roughness={0.86} />
            </mesh>
            <mesh
              position={[x * 0.9, 0.56, -0.52]}
              rotation={[0.26, 0, 0]}
              geometry={pillowFrontGeo}
              castShadow
            >
              <meshPhysicalMaterial
                color={idx === 0 ? "#D69AA9" : "#9E8FB8"}
                bumpMap={linenBump ?? undefined}
                bumpScale={0.012}
                roughness={0.88}
              />
            </mesh>
          </group>
        ))}

        {/* Mid-Century Walnut Nightstand + Turned Ceramic Table Lamp */}
        <group position={[1.32, 0, -0.82]}>
          {[
            [-0.2, 0, -0.18],
            [0.2, 0, -0.18],
            [-0.2, 0, 0.18],
            [0.2, 0, 0.18],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} geometry={bedLegGeo} castShadow>
              <meshStandardMaterial color="#3E2820" roughness={0.48} />
            </mesh>
          ))}
          <RoundedBox args={[0.52, 0.34, 0.48]} radius={0.02} position={[0, 0.31, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#4A3228" roughness={0.5} />
          </RoundedBox>
          {/* Brass drawer pull */}
          <mesh position={[0, 0.34, 0.245]}>
            <boxGeometry args={[0.14, 0.016, 0.015]} />
            <meshStandardMaterial color="#C89F65" metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Stacked Books on Nightstand */}
          <mesh position={[-0.12, 0.495, 0.06]} rotation={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[0.16, 0.03, 0.21]} />
            <meshStandardMaterial color="#262D47" roughness={0.75} />
          </mesh>
          <mesh position={[-0.12, 0.522, 0.06]} rotation={[0, -0.08, 0]} castShadow>
            <boxGeometry args={[0.14, 0.024, 0.19]} />
            <meshStandardMaterial color="#8B4A5E" roughness={0.75} />
          </mesh>
          {/* Turned Ceramic Lamp Base + Linen Shade */}
          <mesh position={[0.08, 0.48, -0.04]} geometry={lampBaseGeo} castShadow>
            <meshStandardMaterial color="#E6DDD0" roughness={0.35} />
          </mesh>
          <mesh position={[0.08, 0.69, -0.04]} geometry={lampShadeGeo}>
            <meshStandardMaterial
              color="#FFF0D6"
              emissive="#FFBE76"
              emissiveIntensity={0.85}
              roughness={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
          <pointLight position={[0.08, 0.72, 0.04]} intensity={2.1} distance={5.2} decay={1.9} color="#FFBE76" />
        </group>
      </group>

      {/* ==================== READING & ABOUT ME NOOK (Front-Left) ==================== */}
      <group position={[-2.9, 0, 2.05]}>
        {/* Mid-Century Curved Lounge Chair */}
        <group position={[0.25, 0, 0.12]} rotation={[0, 0.78, 0]}>
          {[
            [-0.32, 0, -0.3],
            [0.32, 0, -0.3],
            [-0.32, 0, 0.3],
            [0.32, 0, 0.3],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} geometry={chairLegGeo} castShadow>
              <meshStandardMaterial color="#3E2820" roughness={0.48} />
            </mesh>
          ))}
          <RoundedBox args={[0.82, 0.1, 0.8]} radius={0.03} position={[0, 0.24, 0]} castShadow>
            <meshStandardMaterial color="#4A3228" roughness={0.5} />
          </RoundedBox>
          <RoundedBox args={[0.76, 0.18, 0.74]} radius={0.06} position={[0, 0.36, 0.02]} castShadow receiveShadow>
            <meshPhysicalMaterial color="#EAE0D2" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.9} sheen={0.3} />
          </RoundedBox>
          <RoundedBox args={[0.78, 0.46, 0.18]} radius={0.07} position={[0, 0.58, -0.3]} rotation={[-0.12, 0, 0]} castShadow>
            <meshPhysicalMaterial color="#EAE0D2" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.9} sheen={0.3} />
          </RoundedBox>
          {[-0.36, 0.36].map((ax) => (
            <RoundedBox key={ax} args={[0.12, 0.24, 0.66]} radius={0.05} position={[ax, 0.44, -0.02]} castShadow>
              <meshPhysicalMaterial color="#EAE0D2" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.9} />
            </RoundedBox>
          ))}
          {/* Dusty Rose Accent Cushion */}
          <RoundedBox args={[0.36, 0.3, 0.12]} radius={0.05} position={[0, 0.52, -0.14]} rotation={[-0.22, 0, 0]} castShadow>
            <meshPhysicalMaterial color="#8B4A5E" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.88} />
          </RoundedBox>
        </group>

        {/* Arched Brass Floor Lamp */}
        <group position={[-0.48, 0, -0.45]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.19, 0.04, 24]} />
            <meshStandardMaterial color="#3B2B25" roughness={0.45} />
          </mesh>
          <mesh geometry={floorLampArmGeo} castShadow>
            <meshStandardMaterial color="#C89F65" metalness={0.72} roughness={0.28} />
          </mesh>
          <mesh position={[0.28, 1.66, 0.18]} geometry={lampShadeGeo}>
            <meshStandardMaterial
              color="#FFF0D6"
              emissive="#FFBE76"
              emissiveIntensity={0.8}
              roughness={0.55}
              side={THREE.DoubleSide}
            />
          </mesh>
          <pointLight position={[0.28, 1.58, 0.18]} intensity={1.75} distance={4.8} decay={2} color="#FFBE76" />
        </group>

        {/* Framed "About Bhoomika" Gallery Display Easel */}
        <group
          position={[0.72, 0.78, 0.78]}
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
          <mesh position={[0, -0.38, -0.06]} rotation={[0.14, 0, 0]} castShadow>
            <boxGeometry args={[0.05, 0.88, 0.045]} />
            <meshStandardMaterial color="#4A3228" roughness={0.52} />
          </mesh>
          <RoundedBox args={[0.72, 0.9, 0.04]} radius={0.01} castShadow>
            <meshStandardMaterial
              color="#4A3228"
              emissive={hoveredAbout ? "#F0A6CA" : "#000000"}
              emissiveIntensity={0.25}
              roughness={0.45}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[0.64, 0.82]} />
            <meshBasicMaterial map={aboutPosterTexture ?? undefined} />
          </mesh>
          {hoveredAbout && (
            <Html position={[0, 0.6, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#F0A6CA]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
                Reading Corner · About Me
              </div>
            </Html>
          )}
        </group>
      </group>

      {/* ==================== COCO'S PLUSH BOLSTER PET BED ==================== */}
      <group position={[-0.45, 0.006, 0.55]}>
        <mesh geometry={dogBedGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#8B4A5E"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.015}
            roughness={0.9}
            sheen={0.35}
          />
        </mesh>
        <mesh position={[0, 0.06, 0]} receiveShadow>
          <cylinderGeometry args={[0.29, 0.29, 0.03, 28]} />
          <meshPhysicalMaterial color="#EAE0D2" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
}
