"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { createAnimeToonGradient } from "./roomMaterials";

type CocoState =
  | "idle"
  | "walk"
  | "sit"
  | "lie"
  | "sleep"
  | "sniff"
  | "stretch"
  | "lookWindow"
  | "approachPlayer";

const WALK_MIN_X = -0.95;
const WALK_MAX_X = 0.95;
const WALK_MIN_Z = -0.35;
const WALK_MAX_Z = 0.55;

const CUSHION_POS = new THREE.Vector2(-0.25, 0.1);
const WINDOW_POS = new THREE.Vector2(-0.75, -0.15);
const DESK_POS = new THREE.Vector2(0.75, -0.15);
const LOUNGE_POS = new THREE.Vector2(-0.45, 0.35);

interface CocoDogProps {
  reducedMotion: boolean;
}

function createSpitzTorsoGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, -0.19),
    new THREE.Vector2(0.072, -0.16),
    new THREE.Vector2(0.095, -0.09),
    new THREE.Vector2(0.088, -0.02),
    new THREE.Vector2(0.11, 0.08),
    new THREE.Vector2(0.122, 0.13),
    new THREE.Vector2(0.1, 0.18),
    new THREE.Vector2(0.065, 0.22),
    new THREE.Vector2(0.0, 0.23),
  ];
  const geo = new THREE.LatheGeometry(pts, 26);
  geo.rotateX(Math.PI / 2);
  return geo;
}

function createSpitzEarGeometry(scale = 1): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.028 * scale, 0);
  shape.quadraticCurveTo(-0.024 * scale, 0.052 * scale, 0, 0.088 * scale);
  shape.quadraticCurveTo(0.024 * scale, 0.052 * scale, 0.028 * scale, 0);
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.011 * scale,
    bevelEnabled: true,
    bevelThickness: 0.0035 * scale,
    bevelSize: 0.0035 * scale,
    bevelSegments: 2,
  });
}

function isWalkable(x: number, z: number): boolean {
  return x >= WALK_MIN_X && x <= WALK_MAX_X && z >= WALK_MIN_Z && z <= WALK_MAX_Z;
}

export default function CocoDog({ reducedMotion }: CocoDogProps) {
  const { camera } = useThree();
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

  const toonGrad = useMemo(() => createAnimeToonGradient(), []);
  const torsoGeo = useMemo(() => createSpitzTorsoGeometry(), []);
  const outerEarGeo = useMemo(() => createSpitzEarGeometry(1), []);
  const innerEarGeo = useMemo(() => createSpitzEarGeometry(0.62), []);

  const softShadowTex = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
    grad.addColorStop(0, "rgba(62, 42, 36, 0.36)");
    grad.addColorStop(0.55, "rgba(62, 42, 36, 0.16)");
    grad.addColorStop(1, "rgba(62, 42, 36, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const tailGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.075, -0.048),
      new THREE.Vector3(0, 0.16, 0.01),
      new THREE.Vector3(0.01, 0.18, 0.095),
      new THREE.Vector3(0.018, 0.135, 0.13),
    ]);
    return new THREE.TubeGeometry(curve, 22, 0.041, 12, false);
  }, []);

  const ai = useRef({
    state: "sit" as CocoState,
    timer: 3.2,
    pos: new THREE.Vector2(-0.3, 0.35),
    target: new THREE.Vector2(0.45, -0.15),
    yaw: 0.65,
    speed: 0,
    walkPhase: 0,
    blinkTimer: 2.6,
    isBlinking: false,
    reactedTimer: 0,
  });

  useEffect(() => {
    return () => {
      toonGrad.dispose();
      torsoGeo.dispose();
      outerEarGeo.dispose();
      innerEarGeo.dispose();
      tailGeo.dispose();
      softShadowTex?.dispose();
      document.body.style.cursor = "auto";
      if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    };
  }, [toonGrad, torsoGeo, outerEarGeo, innerEarGeo, tailGeo, softShadowTex]);

  const pickNextBehavior = () => {
    const cur = ai.current;
    const r = Math.random();

    if (r < 0.4) {
      cur.state = "walk";
      const destChoice = Math.random();
      if (destChoice < 0.28) cur.target.copy(CUSHION_POS);
      else if (destChoice < 0.52) cur.target.copy(WINDOW_POS);
      else if (destChoice < 0.74) cur.target.copy(DESK_POS);
      else if (destChoice < 0.88) cur.target.copy(LOUNGE_POS);
      else {
        const tx = WALK_MIN_X + Math.random() * (WALK_MAX_X - WALK_MIN_X);
        const tz = WALK_MIN_Z + Math.random() * (WALK_MAX_Z - WALK_MIN_Z);
        if (isWalkable(tx, tz)) cur.target.set(tx, tz);
        else cur.target.copy(CUSHION_POS);
      }
      cur.timer = 8.5;
    } else if (r < 0.58) {
      cur.state = "sit";
      cur.timer = 4.5 + Math.random() * 4.0;
    } else if (r < 0.72) {
      cur.state = "lie";
      cur.timer = 5.0 + Math.random() * 4.5;
    } else if (r < 0.82) {
      cur.state = "sleep";
      cur.timer = 6.5 + Math.random() * 5.0;
    } else if (r < 0.9) {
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

      if (cur.state === "walk" || cur.state === "approachPlayer") {
        const dx = cur.target.x - cur.pos.x;
        const dz = cur.target.y - cur.pos.y;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.14) {
          cur.speed = THREE.MathUtils.lerp(cur.speed, 0, delta * 6);
          if (cur.state === "approachPlayer") {
            cur.state = "sit";
            cur.timer = 5.0;
          } else if (cur.pos.distanceTo(CUSHION_POS) < 0.32) {
            cur.state = Math.random() < 0.65 ? "sleep" : "lie";
            cur.timer = 7.0 + Math.random() * 5.0;
          } else if (cur.pos.distanceTo(WINDOW_POS) < 0.32) {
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
          cur.yaw += diff * Math.min(1, delta * 4.8);

          cur.speed = THREE.MathUtils.lerp(cur.speed, 0.48, delta * 3.5);
          const nx = cur.pos.x + Math.sin(cur.yaw) * cur.speed * delta;
          const nz = cur.pos.y + Math.cos(cur.yaw) * cur.speed * delta;
          if (isWalkable(nx, nz)) {
            cur.pos.x = nx;
            cur.pos.y = nz;
          } else {
            cur.state = "sit";
            cur.timer = 3.0;
          }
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

    const isWalking =
      (cur.state === "walk" || cur.state === "approachPlayer") && cur.speed > 0.05;
    const isSitting = cur.state === "sit";
    const isLying = cur.state === "lie" || cur.state === "sleep";
    const isSleeping = cur.state === "sleep";
    const isSniffing = cur.state === "sniff";
    const isStretching = cur.state === "stretch";
    const isHappy = cur.reactedTimer > 0;

    let targetBodyY = 0.195;
    let targetBodyPitch = 0;
    if (isSitting) {
      targetBodyY = 0.155;
      targetBodyPitch = -0.28;
    } else if (isLying) {
      targetBodyY = 0.098;
      targetBodyPitch = 0.03;
    } else if (isStretching) {
      targetBodyY = 0.165;
      targetBodyPitch = 0.24;
    } else if (isWalking) {
      targetBodyY = 0.195 + Math.abs(Math.sin(cur.walkPhase)) * 0.015;
    }
    if (isHappy && !isLying) {
      targetBodyY += Math.abs(Math.sin(t * 11)) * 0.03;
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
      targetHeadYaw = Math.sin(t * 5.5) * 0.22;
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
    cur.reactedTimer = 2.8;

    // Approach player playfully within walkable bounds
    const camX = THREE.MathUtils.clamp(camera.position.x * 0.25, WALK_MIN_X, WALK_MAX_X);
    const camZ = THREE.MathUtils.clamp(camera.position.z * 0.25, WALK_MIN_Z, WALK_MAX_Z);
    if (isWalkable(camX, camZ) && cur.pos.distanceTo(new THREE.Vector2(camX, camZ)) > 0.35) {
      cur.target.set(camX, camZ);
      cur.state = "approachPlayer";
      cur.timer = 4.5;
    } else {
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
      position={[-0.3, 0.005, 0.35]}
      scale={[1.45, 1.45, 1.45]}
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
      {/* Invisible generous hit target so clicking/tapping Coco always registers */}
      <mesh position={[0, 0.2, 0.02]}>
        <sphereGeometry args={[0.27, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Feathered Soft Ground Contact Shadow */}
      <mesh ref={shadowRef} position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.15, 0.9, 1]}>
        <planeGeometry args={[0.54, 0.54]} />
        <meshBasicMaterial
          map={softShadowTex ?? undefined}
          color="#3E2A24"
          transparent
          opacity={softShadowTex ? 0.95 : 0.28}
          depthWrite={false}
        />
      </mesh>

      {/* Anime-Game Cel-Shaded Companion */}
      <group ref={bodyRef} position={[0, 0.195, 0]}>
        {/* Sculpted Torso + Warm Sepia Ink Outline */}
        <mesh geometry={torsoGeo} castShadow receiveShadow>
          <meshToonMaterial color="#FCF5ED" gradientMap={toonGrad} />
        </mesh>
        <mesh geometry={torsoGeo} scale={[1.035, 1.035, 1.028]}>
          <meshBasicMaterial color="#4D352C" side={THREE.BackSide} />
        </mesh>

        {/* Neck & Sculpted Head */}
        <group ref={neckRef} position={[0, 0.095, 0.165]}>
          <group ref={headRef} position={[0, 0.052, 0.028]}>
            <mesh scale={[1.05, 0.96, 1.02]} castShadow>
              <sphereGeometry args={[0.094, 20, 20]} />
              <meshToonMaterial color="#FCF5ED" gradientMap={toonGrad} />
            </mesh>
            <mesh scale={[1.085, 0.995, 1.055]}>
              <sphereGeometry args={[0.094, 18, 18]} />
              <meshBasicMaterial color="#4D352C" side={THREE.BackSide} />
            </mesh>

            {/* Tapered Spitz Snout */}
            <mesh
              position={[0, -0.02, 0.085]}
              rotation={[Math.PI / 2 + 0.08, 0, 0]}
              scale={[0.92, 1.0, 0.78]}
              castShadow
            >
              <coneGeometry args={[0.042, 0.09, 16]} />
              <meshToonMaterial color="#FAF6F0" gradientMap={toonGrad} />
            </mesh>

            {/* Dark Nose */}
            <mesh position={[0, -0.013, 0.132]}>
              <sphereGeometry args={[0.014, 10, 10]} />
              <meshStandardMaterial color="#1E1820" roughness={0.2} />
            </mesh>

            {/* Expressive Dark Eyes with Anime White Catchlights */}
            <group position={[-0.038, 0.019, 0.082]}>
              <mesh ref={eyeLRef}>
                <sphereGeometry args={[0.016, 12, 12]} />
                <meshBasicMaterial color="#18121A" />
              </mesh>
              <mesh position={[0.0045, 0.0055, 0.012]}>
                <sphereGeometry args={[0.0048, 8, 8]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
            </group>
            <group position={[0.038, 0.019, 0.082]}>
              <mesh ref={eyeRRef}>
                <sphereGeometry args={[0.016, 12, 12]} />
                <meshBasicMaterial color="#18121A" />
              </mesh>
              <mesh position={[-0.0045, 0.0055, 0.012]}>
                <sphereGeometry args={[0.0048, 8, 8]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
            </group>

            {/* Upright Pointed Spitz Ears */}
            <group ref={earLRef} position={[-0.055, 0.07, -0.008]} rotation={[0.08, 0.12, 0.14]}>
              <mesh geometry={outerEarGeo} castShadow>
                <meshToonMaterial color="#FFFFFF" gradientMap={toonGrad} />
              </mesh>
              <mesh position={[0, 0.007, 0.01]} geometry={innerEarGeo}>
                <meshToonMaterial color="#F4BAC9" gradientMap={toonGrad} />
              </mesh>
            </group>
            <group ref={earRRef} position={[0.055, 0.07, -0.008]} rotation={[0.08, -0.12, -0.14]}>
              <mesh geometry={outerEarGeo} castShadow>
                <meshToonMaterial color="#FFFFFF" gradientMap={toonGrad} />
              </mesh>
              <mesh position={[0, 0.007, 0.01]} geometry={innerEarGeo}>
                <meshToonMaterial color="#F4BAC9" gradientMap={toonGrad} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Plumed Curled Spitz Tail */}
        <group ref={tailRef} position={[0, 0.048, -0.15]}>
          <mesh geometry={tailGeo} castShadow>
            <meshToonMaterial color="#FFFFFF" gradientMap={toonGrad} />
          </mesh>
        </group>

        {/* 4 Articulated Legs */}
        {[
          { ref: legFLRef, pos: [-0.058, -0.06, 0.095] as [number, number, number] },
          { ref: legFRRef, pos: [0.058, -0.06, 0.095] as [number, number, number] },
          { ref: legBLRef, pos: [-0.058, -0.06, -0.095] as [number, number, number] },
          { ref: legBRRef, pos: [0.058, -0.06, -0.095] as [number, number, number] },
        ].map((leg, i) => (
          <group key={i} ref={leg.ref} position={leg.pos}>
            <mesh position={[0, -0.06, 0]} castShadow>
              <capsuleGeometry args={[0.024, 0.075, 8, 12]} />
              <meshToonMaterial color="#FFFFFF" gradientMap={toonGrad} />
            </mesh>
            <mesh position={[0, -0.115, 0.012]} scale={[1, 0.72, 1.25]} castShadow>
              <sphereGeometry args={[0.023, 10, 10]} />
              <meshToonMaterial color="#FFFFFF" gradientMap={toonGrad} />
            </mesh>
          </group>
        ))}
      </group>

      {(showIntro || hovered) && (
        <Html position={[0, 0.62, 0]} center distanceFactor={2.8}>
          <div className="pointer-events-none w-max rounded-full border border-[#F0A6CA]/55 bg-[#0F1629]/92 px-3 py-1 text-center shadow-lg backdrop-blur-md">
            <p className="text-[11px] font-semibold text-[#FAF3E8]">
              Hi, I am Coco 🐾
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}
