"use client";

import { useMemo, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createAnimeWallpaperTexture,
  createCozyGameRugTexture,
  createHoneyOakFloorTextures,
  createLinenTexture,
} from "./roomMaterials";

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
    const gather = 1 - 0.1 * Math.exp(-Math.pow((normY - 0.4) * 3.8, 2));
    pos.setX(i, x * gather);
    const z =
      Math.sin((x / width) * Math.PI * 7) * 0.045 +
      Math.sin((x / width) * Math.PI * 3.5 + normY * 2.2) * 0.02;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createPotGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.08, 0.0),
    new THREE.Vector2(0.11, 0.08),
    new THREE.Vector2(0.118, 0.16),
    new THREE.Vector2(0.105, 0.21),
    new THREE.Vector2(0.112, 0.225),
    new THREE.Vector2(0.095, 0.225),
  ];
  return new THREE.LatheGeometry(pts, 24);
}

function createLeafGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.08, 0.03, 0.13, 0.12, 0.1, 0.22);
  shape.bezierCurveTo(0.06, 0.28, 0.02, 0.32, 0, 0.35);
  shape.bezierCurveTo(-0.02, 0.32, -0.06, 0.28, -0.1, 0.22);
  shape.bezierCurveTo(-0.13, 0.12, -0.08, 0.03, 0, 0);
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.004,
    bevelEnabled: true,
    bevelThickness: 0.0015,
    bevelSize: 0.0015,
    bevelSegments: 2,
  });
}

function createLanternShadeGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.08, 0.0),
    new THREE.Vector2(0.22, 0.04),
    new THREE.Vector2(0.27, 0.12),
    new THREE.Vector2(0.24, 0.21),
    new THREE.Vector2(0.1, 0.25),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

export default function MainRoom({ reducedMotion }: MainRoomProps) {
  const curtainLRef = useRef<THREE.Mesh>(null);
  const curtainRRef = useRef<THREE.Mesh>(null);
  const lanternRef = useRef<THREE.Group>(null);
  const plantRef = useRef<THREE.Group>(null);

  const floorTex = useMemo(() => createHoneyOakFloorTextures(), []);
  const wallTex = useMemo(() => createAnimeWallpaperTexture(), []);
  const rugTex = useMemo(() => createCozyGameRugTexture(), []);
  const linenBump = useMemo(() => createLinenTexture(), []);

  // Left Wall (x = -3.2) with large architectural window
  const leftWallGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.9, 0);
    shape.lineTo(2.9, 0);
    shape.lineTo(2.9, 3.2);
    shape.lineTo(-2.9, 3.2);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-1.45, 0.68);
    hole.lineTo(1.75, 0.68);
    hole.lineTo(1.75, 2.68);
    hole.lineTo(-1.45, 2.68);
    hole.closePath();
    shape.holes.push(hole);

    return new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: false });
  }, []);

  const curtainGeo = useMemo(() => createFoldedCurtainGeometry(0.78, 2.35), []);
  const potGeo = useMemo(() => createPotGeometry(), []);
  const leafGeo = useMemo(() => createLeafGeometry(), []);
  const lanternGeo = useMemo(() => createLanternShadeGeometry(), []);

  const stemGeos = useMemo(() => {
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.18, 0),
        new THREE.Vector3(-0.05, 0.34, 0.04),
        new THREE.Vector3(-0.1, 0.45, 0.08),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.18, 0),
        new THREE.Vector3(0.06, 0.32, -0.04),
        new THREE.Vector3(0.12, 0.42, -0.06),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.18, 0),
        new THREE.Vector3(0.02, 0.36, 0.04),
        new THREE.Vector3(0.04, 0.5, 0.08),
      ]),
    ];
    return curves.map((c) => new THREE.TubeGeometry(c, 10, 0.007, 8, false));
  }, []);

  useEffect(() => {
    return () => {
      floorTex?.map.dispose();
      floorTex?.bumpMap.dispose();
      floorTex?.roughnessMap.dispose();
      wallTex?.dispose();
      rugTex?.dispose();
      linenBump?.dispose();
      leftWallGeo.dispose();
      curtainGeo.dispose();
      potGeo.dispose();
      leafGeo.dispose();
      lanternGeo.dispose();
      stemGeos.forEach((g) => g.dispose());
    };
  }, [
    floorTex,
    wallTex,
    rugTex,
    linenBump,
    leftWallGeo,
    curtainGeo,
    potGeo,
    leafGeo,
    lanternGeo,
    stemGeos,
  ]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (curtainLRef.current) {
      curtainLRef.current.rotation.z = Math.sin(t * 0.75) * 0.016;
      curtainLRef.current.rotation.y = Math.sin(t * 0.55) * 0.025;
    }
    if (curtainRRef.current) {
      curtainRRef.current.rotation.z = Math.sin(t * 0.75 + 1.0) * 0.016;
      curtainRRef.current.rotation.y = Math.sin(t * 0.55 + 0.8) * 0.025;
    }
    if (lanternRef.current) {
      lanternRef.current.rotation.z = Math.sin(t * 0.85) * 0.022;
      lanternRef.current.rotation.x = Math.cos(t * 0.65) * 0.014;
    }
    if (plantRef.current) {
      plantRef.current.rotation.z = Math.sin(t * 1.1) * 0.025;
    }
  });

  return (
    <group>
      {/* ==================== HONEY OAK FLOOR & WOVEN RUG ==================== */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 5.8]} />
        <meshStandardMaterial
          map={floorTex?.map ?? undefined}
          bumpMap={floorTex?.bumpMap ?? undefined}
          bumpScale={0.01}
          roughnessMap={floorTex?.roughnessMap ?? undefined}
          roughness={0.56}
          metalness={0.04}
        />
      </mesh>

      {/* Cozy Woven Throw Rug */}
      <mesh position={[-0.1, 0.005, 0.22]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.55, 1.95]} />
        <meshStandardMaterial
          map={rugTex ?? undefined}
          bumpMap={linenBump ?? undefined}
          bumpScale={0.012}
          roughness={0.94}
        />
      </mesh>

      {/* ==================== LEFT WALL & ANIME SKY WINDOW ==================== */}
      <group position={[-3.2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0, -0.22]} geometry={leftWallGeo} receiveShadow>
          <meshStandardMaterial map={wallTex ?? undefined} roughness={0.86} />
        </mesh>

        {/* Warm Oak Window Frame & Sill */}
        <mesh position={[0.15, 0.66, 0.05]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.06, 0.34]} />
          <meshStandardMaterial color="#6B4A35" roughness={0.52} />
        </mesh>
        <mesh position={[0.15, 2.7, 0.02]}>
          <boxGeometry args={[3.4, 0.07, 0.25]} />
          <meshStandardMaterial color="#6B4A35" roughness={0.52} />
        </mesh>
        {[-1.45, 0.15, 1.75].map((x) => (
          <mesh key={x} position={[x, 1.68, -0.02]} castShadow>
            <boxGeometry args={[0.065, 2.04, 0.16]} />
            <meshStandardMaterial color="#583B29" roughness={0.54} />
          </mesh>
        ))}

        {/* Subtle Window Glass */}
        <mesh position={[0.15, 1.68, -0.02]}>
          <planeGeometry args={[3.16, 1.98]} />
          <meshPhysicalMaterial
            color="#E8DFF5"
            transparent
            opacity={0.07}
            roughness={0.08}
            reflectivity={0.65}
          />
        </mesh>

        {/* Brass Curtain Rod */}
        <mesh position={[0.15, 2.86, 0.14]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.016, 0.016, 3.85, 12]} />
          <meshStandardMaterial color="#C89F65" metalness={0.65} roughness={0.3} />
        </mesh>

        {/* Swaying Dusty-Rose Curtains */}
        <mesh ref={curtainLRef} position={[-1.3, 1.64, 0.15]} geometry={curtainGeo} castShadow>
          <meshPhysicalMaterial
            color="#96566A"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.014}
            roughness={0.88}
            sheen={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh ref={curtainRRef} position={[1.6, 1.64, 0.15]} geometry={curtainGeo} castShadow>
          <meshPhysicalMaterial
            color="#96566A"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.014}
            roughness={0.88}
            sheen={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* ==================== BACK WALL (z = -2.9) ==================== */}
      <group position={[0, 0, -2.9]}>
        <mesh position={[0, 1.6, 0]} receiveShadow>
          <planeGeometry args={[6.4, 3.2]} />
          <meshStandardMaterial map={wallTex ?? undefined} roughness={0.86} />
        </mesh>
        {/* Warm Wood Wainscoting & Baseboard */}
        <mesh position={[0, 0.38, 0.015]} receiveShadow>
          <boxGeometry args={[6.36, 0.76, 0.03]} />
          <meshStandardMaterial color="#583C2E" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.77, 0.025]}>
          <boxGeometry args={[6.36, 0.045, 0.045]} />
          <meshStandardMaterial color="#73503D" roughness={0.55} />
        </mesh>
      </group>

      {/* ==================== RIGHT WALL (x = +3.2) ==================== */}
      <group position={[3.2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 1.6, 0]} receiveShadow>
          <planeGeometry args={[5.8, 3.2]} />
          <meshStandardMaterial map={wallTex ?? undefined} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.38, 0.015]} receiveShadow>
          <boxGeometry args={[5.76, 0.76, 0.03]} />
          <meshStandardMaterial color="#583C2E" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.77, 0.025]}>
          <boxGeometry args={[5.76, 0.045, 0.045]} />
          <meshStandardMaterial color="#73503D" roughness={0.55} />
        </mesh>
      </group>

      {/* Front Wall behind camera */}
      <mesh position={[0, 1.6, 2.9]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[6.4, 3.2]} />
        <meshStandardMaterial color="#463D56" roughness={0.85} />
      </mesh>

      {/* ==================== FLOOR PLANT IN CERAMIC POT ==================== */}
      <group ref={plantRef} position={[-2.75, 0, -1.95]}>
        <mesh geometry={potGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#E6DDD0" roughness={0.65} />
        </mesh>
        {stemGeos.map((g, i) => (
          <mesh key={i} geometry={g} castShadow>
            <meshStandardMaterial color="#356646" roughness={0.6} />
          </mesh>
        ))}
        {[
          { pos: [-0.11, 0.45, 0.08] as [number, number, number], rot: [0.55, -0.4, 0.25] as [number, number, number], s: 0.9 },
          { pos: [0.13, 0.42, -0.06] as [number, number, number], rot: [0.5, 0.7, -0.2] as [number, number, number], s: 0.85 },
          { pos: [0.04, 0.5, 0.09] as [number, number, number], rot: [0.35, 0.15, 0.05] as [number, number, number], s: 1.0 },
        ].map((leaf, i) => (
          <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={leaf.s} geometry={leafGeo} castShadow>
            <meshStandardMaterial color="#437C57" roughness={0.48} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>

      {/* ==================== WARM CREAM CEILING & RETRO PENDANT LANTERN ==================== */}
      <group position={[0, 3.2, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[6.4, 5.8]} />
          <meshStandardMaterial color="#584D6B" roughness={0.85} />
        </mesh>
        {/* Warm Oak Trim Beams */}
        {[-1.5, 1.5].map((x) => (
          <mesh key={x} position={[x, -0.06, 0]}>
            <boxGeometry args={[0.12, 0.12, 5.8]} />
            <meshStandardMaterial color="#614231" roughness={0.58} />
          </mesh>
        ))}
        {/* Retro Paper-Lantern Pendant Lamp */}
        <group ref={lanternRef} position={[0.15, -0.42, 0.1]}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.42, 8]} />
            <meshStandardMaterial color="#2D242C" />
          </mesh>
          <mesh geometry={lanternGeo}>
            <meshStandardMaterial
              color="#FFF2DC"
              emissive="#FFD194"
              emissiveIntensity={0.75}
              roughness={0.65}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
