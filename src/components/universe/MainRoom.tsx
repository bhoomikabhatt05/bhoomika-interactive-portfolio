"use client";

import { useMemo, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createLinenTexture,
  createPlasterWallTexture,
  createVintageRugTexture,
  createWalnutParquetTextures,
} from "./roomMaterials";

interface MainRoomProps {
  reducedMotion: boolean;
}

function createFoldedCurtainGeometry(width: number, height: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 36, 28);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const normY = (y + height / 2) / height;
    const gather = 1 - 0.1 * Math.exp(-Math.pow((normY - 0.4) * 3.8, 2));
    pos.setX(i, x * gather);
    const z =
      Math.sin((x / width) * Math.PI * 8) * 0.055 +
      Math.sin((x / width) * Math.PI * 4 + normY * 2.4) * 0.022;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createCeramicPotGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.09, 0.0),
    new THREE.Vector2(0.125, 0.09),
    new THREE.Vector2(0.135, 0.18),
    new THREE.Vector2(0.122, 0.24),
    new THREE.Vector2(0.132, 0.26),
    new THREE.Vector2(0.115, 0.26),
    new THREE.Vector2(0.105, 0.22),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

function createMonsteraLeafGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.1, 0.04, 0.16, 0.14, 0.12, 0.26);
  shape.bezierCurveTo(0.08, 0.34, 0.03, 0.38, 0, 0.42);
  shape.bezierCurveTo(-0.03, 0.38, -0.08, 0.34, -0.12, 0.26);
  shape.bezierCurveTo(-0.16, 0.14, -0.1, 0.04, 0, 0);

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.005,
    bevelEnabled: true,
    bevelThickness: 0.002,
    bevelSize: 0.002,
    bevelSegments: 2,
  });
}

export default function MainRoom({ reducedMotion }: MainRoomProps) {
  const curtainLRef = useRef<THREE.Mesh>(null);
  const curtainRRef = useRef<THREE.Mesh>(null);

  const parquet = useMemo(() => createWalnutParquetTextures(), []);
  const rugTex = useMemo(() => createVintageRugTexture(), []);
  const plasterBump = useMemo(() => createPlasterWallTexture(), []);
  const linenBump = useMemo(() => createLinenTexture(), []);

  const leftWallGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-4.5, 0);
    shape.lineTo(4.5, 0);
    shape.lineTo(4.5, 4.2);
    shape.lineTo(-4.5, 4.2);
    shape.closePath();

    // Architectural casement window opening
    const hole = new THREE.Path();
    hole.moveTo(-1.85, 0.78);
    hole.lineTo(2.95, 0.78);
    hole.lineTo(2.95, 3.45);
    hole.lineTo(-1.85, 3.45);
    hole.closePath();
    shape.holes.push(hole);

    return new THREE.ExtrudeGeometry(shape, { depth: 0.26, bevelEnabled: false });
  }, []);

  const curtainGeo = useMemo(() => createFoldedCurtainGeometry(1.02, 3.15), []);
  const potGeo = useMemo(() => createCeramicPotGeometry(), []);
  const leafGeo = useMemo(() => createMonsteraLeafGeometry(), []);

  const stemGeometries = useMemo(() => {
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.2, 0),
        new THREE.Vector3(-0.06, 0.38, 0.04),
        new THREE.Vector3(-0.12, 0.52, 0.09),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.2, 0),
        new THREE.Vector3(0.08, 0.36, -0.04),
        new THREE.Vector3(0.15, 0.48, -0.07),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.2, 0),
        new THREE.Vector3(0.02, 0.42, 0.05),
        new THREE.Vector3(0.05, 0.6, 0.1),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.2, 0),
        new THREE.Vector3(-0.07, 0.32, -0.06),
        new THREE.Vector3(-0.14, 0.42, -0.1),
      ]),
    ];
    return curves.map((c) => new THREE.TubeGeometry(c, 12, 0.008, 8, false));
  }, []);

  useEffect(() => {
    return () => {
      parquet?.map.dispose();
      parquet?.bumpMap.dispose();
      parquet?.roughnessMap.dispose();
      rugTex?.dispose();
      plasterBump?.dispose();
      linenBump?.dispose();
      leftWallGeo.dispose();
      curtainGeo.dispose();
      potGeo.dispose();
      leafGeo.dispose();
      stemGeometries.forEach((g) => g.dispose());
    };
  }, [
    parquet,
    rugTex,
    plasterBump,
    linenBump,
    leftWallGeo,
    curtainGeo,
    potGeo,
    leafGeo,
    stemGeometries,
  ]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (curtainLRef.current) {
      curtainLRef.current.rotation.z = Math.sin(t * 0.65) * 0.012;
    }
    if (curtainRRef.current) {
      curtainRRef.current.rotation.z = Math.sin(t * 0.65 + 1.0) * 0.012;
    }
  });

  return (
    <group>
      {/* ==================== WALNUT PARQUET FLOOR & VINTAGE RUG ==================== */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.2, 9.2]} />
        <meshStandardMaterial
          map={parquet?.map ?? undefined}
          bumpMap={parquet?.bumpMap ?? undefined}
          bumpScale={0.012}
          roughnessMap={parquet?.roughnessMap ?? undefined}
          roughness={0.52}
          metalness={0.06}
        />
      </mesh>

      {/* Vintage Woven Persian-Style Area Rug */}
      <mesh position={[-0.25, 0.005, 0.15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.35, 2.55]} />
        <meshStandardMaterial
          map={rugTex ?? undefined}
          bumpMap={linenBump ?? undefined}
          bumpScale={0.012}
          roughness={0.94}
          metalness={0.0}
        />
      </mesh>

      {/* ==================== LEFT WALL & ARCHITECTURAL CASEMENT WINDOW ==================== */}
      <group position={[-4.5, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0, -0.26]} geometry={leftWallGeo} receiveShadow>
          <meshStandardMaterial
            color="#312B42"
            bumpMap={plasterBump ?? undefined}
            bumpScale={0.008}
            roughness={0.85}
          />
        </mesh>

        {/* Walnut Window Trim & Deep Sill */}
        <mesh position={[0.55, 0.76, 0.06]} castShadow receiveShadow>
          <boxGeometry args={[5.05, 0.07, 0.42]} />
          <meshStandardMaterial color="#4A3228" roughness={0.48} />
        </mesh>
        <mesh position={[0.55, 3.47, 0.02]}>
          <boxGeometry args={[5.05, 0.08, 0.3]} />
          <meshStandardMaterial color="#4A3228" roughness={0.5} />
        </mesh>
        {/* Wooden Casement Mullions */}
        {[-1.85, -0.25, 1.35, 2.95].map((x) => (
          <mesh key={x} position={[x, 2.11, -0.02]} castShadow>
            <boxGeometry args={[0.075, 2.72, 0.18]} />
            <meshStandardMaterial color="#3B2720" roughness={0.5} />
          </mesh>
        ))}

        {/* Interior Glass Reflection */}
        <mesh position={[0.55, 2.11, -0.03]}>
          <planeGeometry args={[4.8, 2.66]} />
          <meshPhysicalMaterial
            color="#D8D4F2"
            transparent
            opacity={0.08}
            roughness={0.06}
            metalness={0.1}
            reflectivity={0.75}
          />
        </mesh>

        {/* Brass Curtain Rod */}
        <mesh position={[0.55, 3.66, 0.16]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 5.65, 14]} />
          <meshStandardMaterial color="#C89F65" metalness={0.65} roughness={0.3} />
        </mesh>

        {/* Translucent Cream Sheer Curtains behind Velvet Drapes */}
        <mesh position={[0.55, 2.1, 0.08]}>
          <planeGeometry args={[4.7, 2.9]} />
          <meshStandardMaterial
            color="#FAF3E8"
            transparent
            opacity={0.12}
            roughness={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Draped Dusty-Burgundy Velvet Curtains */}
        <mesh
          ref={curtainLRef}
          position={[-1.65, 2.08, 0.18]}
          geometry={curtainGeo}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#6E3B4E"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.014}
            roughness={0.86}
            sheen={0.5}
            sheenColor="#C88EA2"
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh
          ref={curtainRRef}
          position={[2.75, 2.08, 0.18]}
          geometry={curtainGeo}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#6E3B4E"
            bumpMap={linenBump ?? undefined}
            bumpScale={0.014}
            roughness={0.86}
            sheen={0.5}
            sheenColor="#C88EA2"
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* ==================== BACK WALL (z = -4.5) WITH WAINSCOTING & MOLDING ==================== */}
      <group position={[0, 0, -4.5]}>
        <mesh position={[0, 2.1, 0]} receiveShadow>
          <planeGeometry args={[9.2, 4.2]} />
          <meshStandardMaterial
            color="#2E283E"
            bumpMap={plasterBump ?? undefined}
            bumpScale={0.008}
            roughness={0.85}
          />
        </mesh>
        {/* Walnut Wainscoting & Chair Rail */}
        <mesh position={[0, 0.48, 0.02]} receiveShadow>
          <boxGeometry args={[9.0, 0.96, 0.035]} />
          <meshStandardMaterial color="#3F2B24" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.98, 0.035]}>
          <boxGeometry args={[9.0, 0.055, 0.055]} />
          <meshStandardMaterial color="#583C30" roughness={0.5} />
        </mesh>
        {/* Vertical Panel Moldings */}
        {[-3.6, -2.4, -1.2, 0.0, 1.2, 2.4, 3.6].map((x) => (
          <mesh key={x} position={[x, 0.48, 0.04]}>
            <boxGeometry args={[0.04, 0.88, 0.02]} />
            <meshStandardMaterial color="#52372C" roughness={0.55} />
          </mesh>
        ))}
      </group>

      {/* ==================== RIGHT WALL (x = +4.5) WITH WAINSCOTING & MOLDING ==================== */}
      <group position={[4.5, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 2.1, 0]} receiveShadow>
          <planeGeometry args={[9.2, 4.2]} />
          <meshStandardMaterial
            color="#2C263C"
            bumpMap={plasterBump ?? undefined}
            bumpScale={0.008}
            roughness={0.85}
          />
        </mesh>
        <mesh position={[0, 0.48, 0.02]} receiveShadow>
          <boxGeometry args={[9.0, 0.96, 0.035]} />
          <meshStandardMaterial color="#3F2B24" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.98, 0.035]}>
          <boxGeometry args={[9.0, 0.055, 0.055]} />
          <meshStandardMaterial color="#583C30" roughness={0.5} />
        </mesh>
      </group>

      {/* Front Wall behind camera */}
      <mesh position={[0, 2.1, 4.5]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[9.2, 4.2]} />
        <meshStandardMaterial color="#231E32" roughness={0.85} />
      </mesh>

      {/* ==================== FLOOR-STANDING MONSTERA IN CERAMIC PLANTER ==================== */}
      <group position={[-3.85, 0, -1.35]}>
        <mesh geometry={potGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#D8CFC4" roughness={0.65} />
        </mesh>
        {/* Soil */}
        <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.105, 16]} />
          <meshStandardMaterial color="#2A1E18" roughness={0.95} />
        </mesh>
        {/* Curved Stems & Sculpted Monstera Leaves */}
        {stemGeometries.map((stemGeo, i) => (
          <mesh key={i} geometry={stemGeo} castShadow>
            <meshStandardMaterial color="#2F5D40" roughness={0.6} />
          </mesh>
        ))}
        {[
          { pos: [-0.13, 0.52, 0.1] as [number, number, number], rot: [0.6, -0.4, 0.3] as [number, number, number], s: 0.95 },
          { pos: [0.16, 0.48, -0.07] as [number, number, number], rot: [0.55, 0.7, -0.25] as [number, number, number], s: 0.9 },
          { pos: [0.06, 0.6, 0.11] as [number, number, number], rot: [0.35, 0.15, 0.05] as [number, number, number], s: 1.08 },
          { pos: [-0.15, 0.42, -0.11] as [number, number, number], rot: [0.65, -1.1, -0.2] as [number, number, number], s: 0.82 },
        ].map((leaf, i) => (
          <mesh
            key={i}
            position={leaf.pos}
            rotation={leaf.rot}
            scale={leaf.s}
            geometry={leafGeo}
            castShadow
          >
            <meshStandardMaterial color="#3A6E4D" roughness={0.48} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>

      {/* ==================== COFFERED TIMBER CEILING ==================== */}
      <group position={[0, 4.2, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[9.2, 9.2]} />
          <meshStandardMaterial color="#262134" roughness={0.8} />
        </mesh>
        {[-2.2, 0.2, 2.5].map((x) => (
          <mesh key={x} position={[x, -0.08, 0]} castShadow>
            <boxGeometry args={[0.16, 0.16, 9.0]} />
            <meshStandardMaterial color="#4A3228" roughness={0.58} />
          </mesh>
        ))}
        {/* Crown Molding along Back & Left Walls */}
        <mesh position={[0, -0.05, -4.45]}>
          <boxGeometry args={[9.0, 0.1, 0.1]} />
          <meshStandardMaterial color="#4A3228" roughness={0.55} />
        </mesh>
        <mesh position={[-4.45, -0.05, 0]}>
          <boxGeometry args={[0.1, 0.1, 9.0]} />
          <meshStandardMaterial color="#4A3228" roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
}
