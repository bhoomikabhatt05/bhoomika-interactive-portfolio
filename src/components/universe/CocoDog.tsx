"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

type CocoState =
  | "idle"
  | "walk"
  | "sit"
  | "lie"
  | "sleep"
  | "sniff"
  | "stretch"
  | "lookWindow";

const WALK_MIN_X = -1.7;
const WALK_MAX_X = 1.25;
const WALK_MIN_Z = -1.2;
const WALK_MAX_Z = 2.15;

const CUSHION_POS = new THREE.Vector2(-0.45, 0.55);
const WINDOW_POS = new THREE.Vector2(-1.65, -0.05);
const DESK_POS = new THREE.Vector2(1.05, -1.05);
const LOUNGE_POS = new THREE.Vector2(-1.2, 1.45);

interface CocoDogProps {
  reducedMotion: boolean;
}

/**
 * Continuous sculpted Spitz torso (rump -> tucked waist -> deep fluffy chest ruff -> neck)
 */
function createSpitzTorsoGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, -0.2),
    new THREE.Vector2(0.075, -0.17),
    new THREE.Vector2(0.1, -0.1),
    new THREE.Vector2(0.094, -0.02),
    new THREE.Vector2(0.115, 0.08),
    new THREE.Vector2(0.128, 0.14),
    new THREE.Vector2(0.105, 0.19),
    new THREE.Vector2(0.068, 0.23),
    new THREE.Vector2(0.0, 0.24),
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.rotateX(Math.PI / 2);
  return geo;
}

/**
 * Beveled upright triangular Spitz ear
 */
function createSpitzEarGeometry(scale = 1): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.03 * scale, 0);
  shape.quadraticCurveTo(-0.026 * scale, 0.055 * scale, 0, 0.092 * scale);
  shape.quadraticCurveTo(0.026 * scale, 0.055 * scale, 0.03 * scale, 0);
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.012 * scale,
    bevelEnabled: true,
    bevelThickness: 0.004 * scale,
    bevelSize: 0.004 * scale,
    bevelSegments: 2,
  });
}

/**
 * Subtle fur-strand bump texture so Coco's coat catches rim light softly
 */
function createFurBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i++) {
    const x = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) * size;
    const y = Math.abs((Math.sin(i * 78.233) * 43758.5453) % 1) * size;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 1, y + 6);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export default function CocoDog({ reducedMotion }: CocoDogProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const neckRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const earLRef = useRef<THREE.Group>(null);
  const earRRef = useRef<THREE.Group>(null);
  const eyeLRef = useRef<THREE.Mesh>(null);
  const eyeRRef = useRef<THREE.Mesh>(null);
  const tailRef = useRef<THREE.Group>(null);
  const legFLRef = useRef<THREE.Group>(null);
  const legFRRef = useRef<THREE.Group>(null);
  const legBLRef = useRef<THREE.Group>(null);
  const legBRRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const speechTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const torsoGeo = useMemo(() => createSpitzTorsoGeometry(), []);
  const outerEarGeo = useMemo(() => createSpitzEarGeometry(1), []);
  const innerEarGeo = useMemo(() => createSpitzEarGeometry(0.62), []);
  const furBump = useMemo(() => createFurBumpTexture(), []);

  // Plumed curled Spitz tail arching gracefully over the back
  const tailGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.08, -0.05),
      new THREE.Vector3(0, 0.17, 0.01),
      new THREE.Vector3(0.01, 0.19, 0.1),
      new THREE.Vector3(0.02, 0.14, 0.14),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.044, 14, false);
  }, []);

  const ai = useRef({
    state: "sit" as CocoState,
    timer: 3.2,
    pos: new THREE.Vector2(-0.35, 0.35),
    target: new THREE.Vector2(0.45, -0.25),
    yaw: 0.65,
    speed: 0,
    walkPhase: 0,
    blinkTimer: 2.6,
    isBlinking: false,
    reactedTimer: 0,
  });

  useEffect(() => {
    return () => {
      torsoGeo.dispose();
      outerEarGeo.dispose();
      innerEarGeo.dispose();
      tailGeo.dispose();
      furBump?.dispose();
      document.body.style.cursor = "auto";
      if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    };
  }, [torsoGeo, outerEarGeo, innerEarGeo, tailGeo, furBump]);

  const pickNextBehavior = () => {
    const cur = ai.current;
    const r = Math.random();

    if (r < 0.38) {
      cur.state = "walk";
      const destChoice = Math.random();
      if (destChoice < 0.28) {
        cur.target.copy(CUSHION_POS);
      } else if (destChoice < 0.52) {
        cur.target.copy(WINDOW_POS);
      } else if (destChoice < 0.74) {
        cur.target.copy(DESK_POS);
      } else if (destChoice < 0.88) {
        cur.target.copy(LOUNGE_POS);
      } else {
        cur.target.set(
          WALK_MIN_X + Math.random() * (WALK_MAX_X - WALK_MIN_X),
          WALK_MIN_Z + Math.random() * (WALK_MAX_Z - WALK_MIN_Z)
        );
      }
      cur.timer = 9.0;
    } else if (r < 0.56) {
      cur.state = "sit";
      cur.timer = 4.5 + Math.random() * 4.0;
    } else if (r < 0.7) {
      cur.state = "lie";
      cur.timer = 5.0 + Math.random() * 4.5;
    } else if (r < 0.8) {
      cur.state = "sleep";
      cur.timer = 6.5 + Math.random() * 5.0;
    } else if (r < 0.89) {
      cur.state = "sniff";
      cur.timer = 3.0 + Math.random() * 2.0;
    } else if (r < 0.95) {
      cur.state = "stretch";
      cur.timer = 2.8;
    } else {
      cur.state = "lookWindow";
      cur.timer = 4.0 + Math.random() * 2.5;
    }
  };

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const cur = ai.current;

    if (!rootRef.current || !bodyRef.current || !headRef.current) return;

    if (!reducedMotion) {
      cur.timer -= delta;
      if (cur.reactedTimer > 0) cur.reactedTimer -= delta;

      if (cur.timer <= 0) {
        pickNextBehavior();
      }

      if (cur.state === "walk") {
        const dx = cur.target.x - cur.pos.x;
        const dz = cur.target.y - cur.pos.y;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.14) {
          cur.speed = THREE.MathUtils.lerp(cur.speed, 0, delta * 6);
          if (cur.pos.distanceTo(CUSHION_POS) < 0.35) {
            cur.state = Math.random() < 0.65 ? "sleep" : "lie";
            cur.timer = 7.0 + Math.random() * 5.0;
          } else if (cur.pos.distanceTo(WINDOW_POS) < 0.35) {
            cur.state = "lookWindow";
            cur.timer = 4.5;
          } else {
            cur.state = Math.random() < 0.55 ? "sit" : "idle";
            cur.timer = 4.0 + Math.random() * 3.5;
          }
        } else {
          const desiredYaw = Math.atan2(dx, dz);
          let diff = desiredYaw - cur.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          cur.yaw += diff * Math.min(1, delta * 4.5);

          cur.speed = THREE.MathUtils.lerp(cur.speed, 0.5, delta * 3.5);
          cur.pos.x = THREE.MathUtils.clamp(
            cur.pos.x + Math.sin(cur.yaw) * cur.speed * delta,
            WALK_MIN_X,
            WALK_MAX_X
          );
          cur.pos.y = THREE.MathUtils.clamp(
            cur.pos.y + Math.cos(cur.yaw) * cur.speed * delta,
            WALK_MIN_Z,
            WALK_MAX_Z
          );
          cur.walkPhase += cur.speed * delta * 10.5;
        }
      } else {
        cur.speed = THREE.MathUtils.lerp(cur.speed, 0, delta * 6);
        if (cur.state === "lookWindow") {
          const desiredYaw = -Math.PI * 0.5;
          let diff = desiredYaw - cur.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          cur.yaw += diff * Math.min(1, delta * 2.5);
        }
      }

      cur.blinkTimer -= delta;
      if (cur.blinkTimer <= 0) {
        if (!cur.isBlinking) {
          cur.isBlinking = true;
          cur.blinkTimer = 0.12;
        } else {
          cur.isBlinking = false;
          cur.blinkTimer = 2.4 + Math.random() * 3.2;
        }
      }
    }

    rootRef.current.position.set(cur.pos.x, 0.005, cur.pos.y);
    rootRef.current.rotation.y = cur.yaw;

    const isWalking = cur.state === "walk" && cur.speed > 0.05;
    const isSitting = cur.state === "sit";
    const isLying = cur.state === "lie" || cur.state === "sleep";
    const isSleeping = cur.state === "sleep";
    const isSniffing = cur.state === "sniff";
    const isStretching = cur.state === "stretch";
    const isHappy = cur.reactedTimer > 0;

    let targetBodyY = 0.205;
    let targetBodyPitch = 0;
    if (isSitting) {
      targetBodyY = 0.165;
      targetBodyPitch = -0.28;
    } else if (isLying) {
      targetBodyY = 0.105;
      targetBodyPitch = 0.03;
    } else if (isStretching) {
      targetBodyY = 0.175;
      targetBodyPitch = 0.24;
    } else if (isWalking) {
      targetBodyY = 0.205 + Math.abs(Math.sin(cur.walkPhase)) * 0.016;
    }
    if (isHappy && !isLying) {
      targetBodyY += Math.abs(Math.sin(t * 11)) * 0.032;
    }

    bodyRef.current.position.y = THREE.MathUtils.lerp(
      bodyRef.current.position.y,
      targetBodyY,
      delta * 7
    );
    bodyRef.current.rotation.x = THREE.MathUtils.lerp(
      bodyRef.current.rotation.x,
      targetBodyPitch,
      delta * 6
    );
    bodyRef.current.rotation.z = isWalking
      ? Math.sin(cur.walkPhase) * 0.04
      : THREE.MathUtils.lerp(bodyRef.current.rotation.z, 0, delta * 5);

    const breath = 1 + Math.sin(t * (isSleeping ? 1.8 : 3.0)) * (isSleeping ? 0.025 : 0.014);
    bodyRef.current.scale.set(1, breath, 1);

    let targetHeadPitch = 0;
    let targetHeadYaw = Math.sin(t * 0.65) * 0.14;
    if (isSleeping) {
      targetHeadPitch = 0.45;
      targetHeadYaw = 0.35;
    } else if (isSniffing) {
      targetHeadPitch = 0.45 + Math.sin(t * 8) * 0.07;
      targetHeadYaw = Math.sin(t * 3.5) * 0.22;
    } else if (cur.state === "lookWindow") {
      targetHeadPitch = -0.18;
      targetHeadYaw = Math.sin(t * 0.5) * 0.12;
    } else if (isHappy) {
      targetHeadPitch = -0.14;
      targetHeadYaw = Math.sin(t * 5.5) * 0.24;
    }

    headRef.current.rotation.x = THREE.MathUtils.lerp(
      headRef.current.rotation.x,
      targetHeadPitch,
      delta * 6
    );
    headRef.current.rotation.y = THREE.MathUtils.lerp(
      headRef.current.rotation.y,
      targetHeadYaw,
      delta * 5
    );

    if (neckRef.current) {
      neckRef.current.rotation.x = isSitting ? 0.22 : isLying ? 0.15 : 0;
    }

    if (earLRef.current && earRRef.current) {
      const twitch = Math.sin(t * 2.1) > 0.92 ? 0.12 : 0;
      earLRef.current.rotation.z = 0.14 + twitch + (isHappy ? 0.07 : 0);
      earRRef.current.rotation.z = -0.14 - (isHappy ? 0.07 : 0);
    }

    const eyeScaleY = cur.isBlinking || isSleeping ? 0.12 : 1;
    if (eyeLRef.current && eyeRRef.current) {
      eyeLRef.current.scale.y = eyeScaleY;
      eyeRRef.current.scale.y = eyeScaleY;
    }

    if (tailRef.current) {
      const wagSpeed = isHappy ? 15 : isWalking ? 9 : isSleeping ? 1.2 : 4.2;
      const wagAmp = isHappy ? 0.42 : isSleeping ? 0.05 : 0.2;
      tailRef.current.rotation.z = Math.sin(t * wagSpeed) * wagAmp;
    }

    const swing = isWalking ? Math.sin(cur.walkPhase) * 0.45 : 0;
    const oppSwing = isWalking ? Math.sin(cur.walkPhase + Math.PI) * 0.45 : 0;

    if (legFLRef.current && legFRRef.current && legBLRef.current && legBRRef.current) {
      if (isLying) {
        legFLRef.current.rotation.x = -1.2;
        legFRRef.current.rotation.x = -1.2;
        legBLRef.current.rotation.x = 1.1;
        legBRRef.current.rotation.x = 1.1;
      } else if (isSitting) {
        legFLRef.current.rotation.x = 0.18;
        legFRRef.current.rotation.x = 0.18;
        legBLRef.current.rotation.x = -0.92;
        legBRRef.current.rotation.x = -0.92;
      } else {
        legFLRef.current.rotation.x = swing;
        legBRRef.current.rotation.x = swing;
        legFRRef.current.rotation.x = oppSwing;
        legBLRef.current.rotation.x = oppSwing;
      }
    }

    if (shadowRef.current) {
      shadowRef.current.scale.set(
        isLying ? 1.22 : 1.0,
        isLying ? 1.18 : 1.0,
        1
      );
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    const cur = ai.current;
    cur.reactedTimer = 2.6;
    if (cur.state === "sleep" || cur.state === "lie") {
      cur.state = "sit";
      cur.timer = 5.0;
    }
    setShowIntro(true);
    if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    speechTimerRef.current = setTimeout(() => setShowIntro(false), 4500);
  };

  return (
    <group
      ref={rootRef}
      position={[-0.35, 0.005, 0.35]}
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Ground Contact Shadow */}
      <mesh ref={shadowRef} position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.25, 24]} />
        <meshBasicMaterial color="#0A0812" transparent opacity={0.44} />
      </mesh>

      {/* Main Sculpted White Indian Spitz */}
      <group ref={bodyRef} position={[0, 0.205, 0]}>
        {/* Continuous Sculpted Torso with Sheen Fur Material */}
        <mesh geometry={torsoGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#F8F4EE"
            bumpMap={furBump ?? undefined}
            bumpScale={0.006}
            roughness={0.86}
            sheen={1.0}
            sheenRoughness={0.65}
            sheenColor="#FFF4E8"
            emissive={hovered ? "#F0A6CA" : "#000000"}
            emissiveIntensity={0.08}
          />
        </mesh>

        {/* Neck & Sculpted Spitz Head */}
        <group ref={neckRef} position={[0, 0.1, 0.175]}>
          <group ref={headRef} position={[0, 0.055, 0.03]}>
            {/* Slightly flattened, wide Spitz cranium */}
            <mesh scale={[1.05, 0.96, 1.02]} castShadow>
              <sphereGeometry args={[0.098, 22, 22]} />
              <meshPhysicalMaterial
                color="#FAF6F0"
                bumpMap={furBump ?? undefined}
                bumpScale={0.005}
                roughness={0.85}
                sheen={1.0}
                sheenColor="#FFF4E8"
              />
            </mesh>

            {/* Tapered Fox-Like Spitz Muzzle */}
            <mesh
              position={[0, -0.022, 0.09]}
              rotation={[Math.PI / 2 + 0.08, 0, 0]}
              scale={[0.92, 1.0, 0.78]}
              castShadow
            >
              <coneGeometry args={[0.044, 0.095, 18]} />
              <meshPhysicalMaterial color="#FBF8F3" roughness={0.84} sheen={0.7} />
            </mesh>

            {/* Glossy Dark Button Nose */}
            <mesh position={[0, -0.014, 0.138]}>
              <sphereGeometry args={[0.015, 12, 12]} />
              <meshStandardMaterial color="#1A151C" roughness={0.14} metalness={0.1} />
            </mesh>

            {/* Expressive Dark Almond Eyes + Specular Catchlights */}
            <mesh ref={eyeLRef} position={[-0.04, 0.018, 0.084]}>
              <sphereGeometry args={[0.014, 12, 12]} />
              <meshStandardMaterial color="#120E14" roughness={0.1} />
            </mesh>
            <mesh ref={eyeRRef} position={[0.04, 0.018, 0.084]}>
              <sphereGeometry args={[0.014, 12, 12]} />
              <meshStandardMaterial color="#120E14" roughness={0.1} />
            </mesh>

            {/* Beveled Upright Triangular Spitz Ears */}
            <group ref={earLRef} position={[-0.058, 0.074, -0.008]} rotation={[0.08, 0.12, 0.14]}>
              <mesh geometry={outerEarGeo} castShadow>
                <meshPhysicalMaterial color="#FAF6F0" roughness={0.85} sheen={0.8} />
              </mesh>
              <mesh position={[0, 0.008, 0.011]} geometry={innerEarGeo}>
                <meshStandardMaterial color="#F0B8C8" roughness={0.8} />
              </mesh>
            </group>
            <group ref={earRRef} position={[0.058, 0.074, -0.008]} rotation={[0.08, -0.12, -0.14]}>
              <mesh geometry={outerEarGeo} castShadow>
                <meshPhysicalMaterial color="#FAF6F0" roughness={0.85} sheen={0.8} />
              </mesh>
              <mesh position={[0, 0.008, 0.011]} geometry={innerEarGeo}>
                <meshStandardMaterial color="#F0B8C8" roughness={0.8} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Plumed Curled Spitz Tail (CatmullRomCurve3 TubeGeometry) */}
        <group ref={tailRef} position={[0, 0.05, -0.16]}>
          <mesh geometry={tailGeo} castShadow>
            <meshPhysicalMaterial
              color="#FAF6F0"
              bumpMap={furBump ?? undefined}
              bumpScale={0.007}
              roughness={0.9}
              sheen={1.0}
              sheenColor="#FFF4E8"
            />
          </mesh>
        </group>

        {/* 4 Feathered Legs with Grounded Paws */}
        {[
          { ref: legFLRef, pos: [-0.062, -0.065, 0.1] as [number, number, number] },
          { ref: legFRRef, pos: [0.062, -0.065, 0.1] as [number, number, number] },
          { ref: legBLRef, pos: [-0.062, -0.065, -0.1] as [number, number, number] },
          { ref: legBRRef, pos: [0.062, -0.065, -0.1] as [number, number, number] },
        ].map((leg, i) => (
          <group key={i} ref={leg.ref} position={leg.pos}>
            <mesh position={[0, -0.064, 0]} castShadow>
              <capsuleGeometry args={[0.026, 0.08, 8, 12]} />
              <meshPhysicalMaterial color="#F8F4EE" roughness={0.88} sheen={0.7} />
            </mesh>
            <mesh position={[0, -0.122, 0.012]} scale={[1, 0.72, 1.25]} castShadow>
              <sphereGeometry args={[0.025, 12, 12]} />
              <meshPhysicalMaterial color="#FAF6F0" roughness={0.85} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Interactive Floating Introduction */}
      {(showIntro || hovered) && (
        <Html position={[0, 0.62, 0]} center distanceFactor={4.5}>
          <div className="pointer-events-none w-max max-w-[235px] rounded-xl border border-[#F0A6CA]/55 bg-[#0F1629]/95 px-3.5 py-2 text-center shadow-xl backdrop-blur-md">
            <p className="text-[12px] font-semibold text-[#FAF3E8]">
              Hi! I&apos;m Coco 🐾
            </p>
            <p className="mt-0.5 font-mono text-[9.5px] text-[#C8BED8]">
              Bhoomika&apos;s little companion · White Indian Spitz
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}
