"use client";

import { useMemo, useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { PanelType } from "./types";
import { createLinenTexture } from "./roomMaterials";

interface BedroomAreaProps {
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
  reducedMotion?: boolean;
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
    const pinch = 1 - 0.18 * (nx * nx * nz * nz);
    pos.setY(i, y * (0.42 + 0.88 * puff) * pinch);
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
    const wrinkle = Math.sin(nx * 5 + nz * 8) * 0.01;
    pos.setY(i, y - edgeDrop + (y > 0 ? wrinkle : 0));
  }
  geo.computeVertexNormals();
  return geo;
}

function createLampBaseGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.065, 0.0),
    new THREE.Vector2(0.08, 0.045),
    new THREE.Vector2(0.072, 0.11),
    new THREE.Vector2(0.032, 0.17),
    new THREE.Vector2(0.022, 0.21),
  ];
  return new THREE.LatheGeometry(pts, 24);
}

function createShadeGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.135, 0.0),
    new THREE.Vector2(0.095, 0.16),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

function createTaperedLegGeometry(height: number): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.014, 0.0),
    new THREE.Vector2(0.024, height),
  ];
  return new THREE.LatheGeometry(pts, 12);
}

function createDogBedGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.36, 0.0),
    new THREE.Vector2(0.39, 0.055),
    new THREE.Vector2(0.36, 0.105),
    new THREE.Vector2(0.3, 0.115),
    new THREE.Vector2(0.25, 0.055),
    new THREE.Vector2(0.0, 0.045),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

export default function BedroomArea({ onSelectPanel, reducedMotion = false }: BedroomAreaProps) {
  const [hoveredAbout, setHoveredAbout] = useState(false);
  const fairyRefs = useRef<(THREE.Mesh | null)[]>([]);
  const bedLampRef = useRef<THREE.PointLight>(null);
  const floorLampRef = useRef<THREE.PointLight>(null);

  const linenBump = useMemo(() => createLinenTexture(), []);
  const pillowBackGeo = useMemo(() => createPillowGeometry(0.54, 0.14, 0.36), []);
  const pillowFrontGeo = useMemo(() => createPillowGeometry(0.4, 0.12, 0.28), []);
  const duvetGeo = useMemo(() => createDuvetGeometry(1.42, 0.22, 1.32), []);
  const lampBaseGeo = useMemo(() => createLampBaseGeometry(), []);
  const lampShadeGeo = useMemo(() => createShadeGeometry(), []);
  const bedLegGeo = useMemo(() => createTaperedLegGeometry(0.13), []);
  const chairLegGeo = useMemo(() => createTaperedLegGeometry(0.2), []);
  const dogBedGeo = useMemo(() => createDogBedGeometry(), []);

  const floorLampArmGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.03, 0),
      new THREE.Vector3(0, 1.2, 0),
      new THREE.Vector3(0.05, 1.5, 0.04),
      new THREE.Vector3(0.18, 1.58, 0.12),
      new THREE.Vector3(0.24, 1.5, 0.15),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.013, 10, false);
  }, []);

  const aboutPosterTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#EDE2D3";
    ctx.fillRect(0, 0, 480, 600);
    ctx.fillStyle = "#231E33";
    ctx.fillRect(34, 34, 412, 532);

    const grad = ctx.createLinearGradient(34, 34, 34, 350);
    grad.addColorStop(0, "#232B4D");
    grad.addColorStop(0.55, "#6F4362");
    grad.addColorStop(1, "#E59876");
    ctx.fillStyle = grad;
    ctx.fillRect(46, 46, 388, 285);

    ctx.fillStyle = "#FFF0C9";
    ctx.beginPath();
    ctx.arc(240, 185, 54, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#1E1829";
    ctx.beginPath();
    ctx.moveTo(46, 331);
    ctx.quadraticCurveTo(160, 265, 270, 310);
    ctx.quadraticCurveTo(360, 275, 434, 318);
    ctx.lineTo(434, 331);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FAF3E8";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("BHOOMIKA BHATT", 56, 396);
    ctx.fillStyle = "#FDBA74";
    ctx.font = "16px monospace";
    ctx.fillText("B.Tech CSE · Expected 2027", 56, 430);
    ctx.fillStyle = "#D4C8E8";
    ctx.font = "15px sans-serif";
    ctx.fillText("iOS & Software Engineering", 56, 462);
    ctx.fillStyle = "#F0A6CA";
    ctx.font = "13px monospace";
    ctx.fillText("Click to open About Me ->", 56, 514);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    fairyRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const pulse = 0.8 + 0.35 * Math.sin(t * 2.2 + idx * 1.1);
      mesh.scale.setScalar(pulse);
    });
    if (bedLampRef.current) {
      bedLampRef.current.intensity = 1.9 + Math.sin(t * 1.5) * 0.12;
    }
    if (floorLampRef.current) {
      floorLampRef.current.intensity = 1.55 + Math.cos(t * 1.3) * 0.1;
    }
  });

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

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    fairyRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const pulse = 0.8 + 0.35 * Math.sin(t * 2.2 + idx * 1.1);
      mesh.scale.setScalar(pulse);
    });
    if (bedLampRef.current) {
      bedLampRef.current.intensity = 1.9 + Math.sin(t * 1.5) * 0.12;
    }
    if (floorLampRef.current) {
      floorLampRef.current.intensity = 1.55 + Math.cos(t * 1.3) * 0.1;
    }
  });

  return (
    <group>
      {/* ==================== COZY BED & SHELF NOOK (Back-Left) ==================== */}
      <group position={[-1.78, 0, -1.78]}>
        {[
          [-0.68, 0, -0.92],
          [0.68, 0, -0.92],
          [-0.68, 0, 0.92],
          [0.68, 0, 0.92],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} geometry={bedLegGeo} castShadow>
            <meshStandardMaterial color="#583B29" roughness={0.5} />
          </mesh>
        ))}

        {/* Walnut Platform Frame */}
        <RoundedBox args={[1.54, 0.14, 2.04]} radius={0.025} position={[0, 0.19, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#6B4A35" roughness={0.5} />
        </RoundedBox>

        {/* Tufted Linen Headboard */}
        <RoundedBox args={[1.62, 0.84, 0.12]} radius={0.03} position={[0, 0.56, -0.98]} castShadow>
          <meshStandardMaterial color="#614231" roughness={0.52} />
        </RoundedBox>
        {[-0.37, 0.37].map((hx) => (
          <RoundedBox key={hx} args={[0.7, 0.7, 0.07]} radius={0.035} position={[hx, 0.58, -0.9]} castShadow>
            <meshPhysicalMaterial
              color="#EDE2D3"
              bumpMap={linenBump ?? undefined}
              bumpScale={0.015}
              roughness={0.88}
              sheen={0.35}
            />
          </RoundedBox>
        ))}

        {/* Mattress, Lavender Duvet & Dusty-Rose Quilt */}
        <RoundedBox args={[1.4, 0.2, 1.84]} radius={0.045} position={[0, 0.36, 0.04]} castShadow receiveShadow>
          <meshPhysicalMaterial color="#F7EFE4" bumpMap={linenBump ?? undefined} bumpScale={0.01} roughness={0.86} />
        </RoundedBox>
        <mesh position={[0, 0.4, 0.28]} geometry={duvetGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#816E9E"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.018}
            roughness={0.88}
            sheen={0.45}
          />
        </mesh>
        <RoundedBox args={[1.45, 0.22, 0.5]} radius={0.045} position={[0, 0.41, 0.66]} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#A65E72"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.016}
            roughness={0.9}
            sheen={0.4}
          />
        </RoundedBox>

        {/* Pillows */}
        {[-0.36, 0.36].map((x, idx) => (
          <group key={idx}>
            <mesh position={[x, 0.54, -0.68]} rotation={[0.42, 0, 0]} geometry={pillowBackGeo} castShadow>
              <meshPhysicalMaterial color="#F7EFE4" bumpMap={linenBump ?? undefined} bumpScale={0.012} roughness={0.86} />
            </mesh>
            <mesh position={[x * 0.9, 0.52, -0.45]} rotation={[0.26, 0, 0]} geometry={pillowFrontGeo} castShadow>
              <meshPhysicalMaterial color={idx === 0 ? "#E4A4B5" : "#B5A7D1"} roughness={0.88} />
            </mesh>
          </group>
        ))}

        {/* Floating Shelf & Warm Fairy String Lights above Bed */}
        <group position={[0, 1.56, -0.96]}>
          <RoundedBox args={[1.42, 0.04, 0.2]} radius={0.008} castShadow>
            <meshStandardMaterial color="#6B4A35" roughness={0.5} />
          </RoundedBox>
          {[-0.45, -0.37, -0.29, 0.38].map((bx, i) => (
            <mesh key={i} position={[bx, 0.11, 0]} castShadow>
              <boxGeometry args={[0.055, 0.18 + (i % 2) * 0.03, 0.14]} />
              <meshStandardMaterial color={["#A65E72", "#EDE2D3", "#3B4668", "#D9A86C"][i]} roughness={0.75} />
            </mesh>
          ))}
          {/* Warm String Light Bulbs under shelf */}
          {[-0.55, -0.32, -0.08, 0.16, 0.4, 0.58].map((lx, i) => (
            <mesh
              key={i}
              ref={(el) => {
                fairyRefs.current[i] = el;
              }}
              position={[lx, -0.04 - Math.sin((i / 5) * Math.PI) * 0.05, 0.06]}
            >
              <sphereGeometry args={[0.015, 8, 8]} />
              <meshBasicMaterial color="#FFE4A3" />
            </mesh>
          ))}
        </group>

        {/* Nightstand + Ceramic Lamp */}
        <group position={[1.08, 0, -0.72]}>
          {[
            [-0.17, 0, -0.15],
            [0.17, 0, -0.15],
            [-0.17, 0, 0.15],
            [0.17, 0, 0.15],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} geometry={bedLegGeo} castShadow>
              <meshStandardMaterial color="#583B29" roughness={0.5} />
            </mesh>
          ))}
          <RoundedBox args={[0.45, 0.3, 0.42]} radius={0.02} position={[0, 0.28, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#6B4A35" roughness={0.5} />
          </RoundedBox>
          <mesh position={[0.06, 0.43, -0.03]} geometry={lampBaseGeo} castShadow>
            <meshStandardMaterial color="#EDE2D3" roughness={0.35} />
          </mesh>
          <mesh position={[0.06, 0.62, -0.03]} geometry={lampShadeGeo}>
            <meshStandardMaterial
              color="#FFF0D6"
              emissive="#FFBE76"
              emissiveIntensity={0.85}
              roughness={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
          <pointLight ref={bedLampRef} position={[0.06, 0.65, 0.05]} intensity={1.9} distance={4.5} decay={1.8} color="#FFBE76" />
        </group>
      </group>

      {/* ==================== READING & ABOUT NOOK (Front-Left) ==================== */}
      <group position={[-2.15, 0, 1.48]}>
        <group position={[0.18, 0, 0.05]} rotation={[0, 0.72, 0]}>
          {[
            [-0.27, 0, -0.25],
            [0.27, 0, -0.25],
            [-0.27, 0, 0.25],
            [0.27, 0, 0.25],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} geometry={chairLegGeo} castShadow>
              <meshStandardMaterial color="#583B29" roughness={0.5} />
            </mesh>
          ))}
          <RoundedBox args={[0.7, 0.09, 0.68]} radius={0.025} position={[0, 0.22, 0]} castShadow>
            <meshStandardMaterial color="#6B4A35" roughness={0.5} />
          </RoundedBox>
          <RoundedBox args={[0.64, 0.16, 0.62]} radius={0.05} position={[0, 0.33, 0.02]} castShadow>
            <meshPhysicalMaterial color="#EDE2D3" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.9} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.4, 0.16]} radius={0.06} position={[0, 0.52, -0.26]} rotation={[-0.12, 0, 0]} castShadow>
            <meshPhysicalMaterial color="#EDE2D3" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.9} />
          </RoundedBox>
          {[-0.3, 0.3].map((ax) => (
            <RoundedBox key={ax} args={[0.1, 0.2, 0.56]} radius={0.04} position={[ax, 0.4, -0.02]} castShadow>
              <meshPhysicalMaterial color="#EDE2D3" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.9} />
            </RoundedBox>
          ))}
          <RoundedBox args={[0.3, 0.26, 0.1]} radius={0.04} position={[0, 0.46, -0.12]} rotation={[-0.22, 0, 0]} castShadow>
            <meshPhysicalMaterial color="#A65E72" roughness={0.88} />
          </RoundedBox>
        </group>

        {/* Arched Brass Floor Lamp */}
        <group position={[-0.45, 0, -0.45]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.17, 0.04, 20]} />
            <meshStandardMaterial color="#4A3228" roughness={0.45} />
          </mesh>
          <mesh geometry={floorLampArmGeo} castShadow>
            <meshStandardMaterial color="#C89F65" metalness={0.7} roughness={0.28} />
          </mesh>
          <mesh position={[0.24, 1.44, 0.15]} geometry={lampShadeGeo}>
            <meshStandardMaterial
              color="#FFF0D6"
              emissive="#FFBE76"
              emissiveIntensity={0.8}
              roughness={0.55}
              side={THREE.DoubleSide}
            />
          </mesh>
          <pointLight ref={floorLampRef} position={[0.24, 1.38, 0.15]} intensity={1.55} distance={4.2} decay={1.8} color="#FFBE76" />
        </group>

        {/* Framed "About Me" Art Print */}
        <group
          position={[0.62, 0.68, 0.64]}
          rotation={[0, 0.92, 0]}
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
          <mesh position={[0, -0.34, -0.05]} rotation={[0.14, 0, 0]} castShadow>
            <boxGeometry args={[0.045, 0.78, 0.04]} />
            <meshStandardMaterial color="#583B29" roughness={0.52} />
          </mesh>
          <RoundedBox args={[0.62, 0.78, 0.035]} radius={0.01} castShadow>
            <meshStandardMaterial
              color="#583B29"
              emissive={hoveredAbout ? "#F0A6CA" : "#000000"}
              emissiveIntensity={0.25}
              roughness={0.45}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[0.55, 0.7]} />
            <meshBasicMaterial map={aboutPosterTexture ?? undefined} />
          </mesh>
          {hoveredAbout && (
            <Html position={[0, 0.52, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#F0A6CA]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
                Reading Corner · About Me
              </div>
            </Html>
          )}
        </group>
      </group>

      {/* ==================== COCO'S PLUSH BOLSTER BED ==================== */}
      <group position={[-0.35, 0.006, 0.55]}>
        <mesh geometry={dogBedGeo} castShadow receiveShadow>
          <meshPhysicalMaterial color="#A65E72" bumpMap={linenBump ?? undefined} bumpScale={0.015} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.055, 0]} receiveShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.025, 24]} />
          <meshPhysicalMaterial color="#EDE2D3" roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
}
