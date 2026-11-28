"use client";

import { useEffect, useRef, useState } from "react";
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

// Walkable floor bounds inside the reconstructed corner studio
const WALK_MIN_X = -1.7;
const WALK_MAX_X = 1.25;
const WALK_MIN_Z = -1.2;
const WALK_MAX_Z = 2.15;

// Meaningful room anchors for Coco
const CUSHION_POS = new THREE.Vector2(-0.45, 0.55);
const WINDOW_POS = new THREE.Vector2(-1.65, -0.05);
const DESK_POS = new THREE.Vector2(1.05, -1.05);
const LOUNGE_POS = new THREE.Vector2(-1.2, 1.45);

interface CocoDogProps {
  reducedMotion: boolean;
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
      document.body.style.cursor = "auto";
      if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    };
  }, []);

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

          cur.speed = THREE.MathUtils.lerp(cur.speed, 0.52, delta * 3.5);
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

      // Blinking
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

    // Grounded body height & posture (paws always stay at y=0)
    let targetBodyY = 0.2;
    let targetBodyPitch = 0;
    if (isSitting) {
      targetBodyY = 0.16;
      targetBodyPitch = -0.28;
    } else if (isLying) {
      targetBodyY = 0.1;
      targetBodyPitch = 0.03;
    } else if (isStretching) {
      targetBodyY = 0.17;
      targetBodyPitch = 0.24;
    } else if (isWalking) {
      targetBodyY = 0.2 + Math.abs(Math.sin(cur.walkPhase)) * 0.018;
    }
    if (isHappy && !isLying) {
      targetBodyY += Math.abs(Math.sin(t * 11)) * 0.035;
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
      ? Math.sin(cur.walkPhase) * 0.045
      : THREE.MathUtils.lerp(bodyRef.current.rotation.z, 0, delta * 5);

    // Subtle breathing
    const breath = 1 + Math.sin(t * (isSleeping ? 1.8 : 3.0)) * (isSleeping ? 0.025 : 0.015);
    bodyRef.current.scale.set(1, breath, 1);

    // Head & neck articulation
    let targetHeadPitch = 0;
    let targetHeadYaw = Math.sin(t * 0.7) * 0.15;
    if (isSleeping) {
      targetHeadPitch = 0.48;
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

    // Pointed Spitz ear twitches
    if (earLRef.current && earRRef.current) {
      const twitch = Math.sin(t * 2.1) > 0.92 ? 0.14 : 0;
      earLRef.current.rotation.z = 0.16 + twitch + (isHappy ? 0.08 : 0);
      earRRef.current.rotation.z = -0.16 - (isHappy ? 0.08 : 0);
    }

    // Eye blinking
    const eyeScaleY = cur.isBlinking || isSleeping ? 0.12 : 1;
    if (eyeLRef.current && eyeRRef.current) {
      eyeLRef.current.scale.y = eyeScaleY;
      eyeRRef.current.scale.y = eyeScaleY;
    }

    // Fluffy curled Spitz tail wagging
    if (tailRef.current) {
      const wagSpeed = isHappy ? 15 : isWalking ? 9 : isSleeping ? 1.2 : 4.2;
      const wagAmp = isHappy ? 0.45 : isSleeping ? 0.05 : 0.22;
      tailRef.current.rotation.z = Math.sin(t * wagSpeed) * wagAmp;
    }

    // 4-leg diagonal trot gait & seated/lying tuck
    const swing = isWalking ? Math.sin(cur.walkPhase) * 0.48 : 0;
    const oppSwing = isWalking ? Math.sin(cur.walkPhase + Math.PI) * 0.48 : 0;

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
      {/* Dynamic Contact Shadow directly on floor */}
      <mesh ref={shadowRef} position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.25, 24]} />
        <meshBasicMaterial color="#090714" transparent opacity={0.42} />
      </mesh>

      {/* Main Articulated White Indian Spitz Body */}
      <group ref={bodyRef} position={[0, 0.2, 0]}>
        {/* Torso */}
        <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.108, 0.23, 12, 20]} />
          <meshStandardMaterial
            color="#FCFAF7"
            emissive={hovered ? "#F0A6CA" : "#000000"}
            emissiveIntensity={0.12}
            roughness={0.86}
          />
        </mesh>

        {/* Dense Fluffy White Spitz Chest Ruff */}
        {[
          [0, 0.02, 0.13, 0.128],
          [-0.055, 0.01, 0.115, 0.095],
          [0.055, 0.01, 0.115, 0.095],
          [0, -0.025, 0.145, 0.092],
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]} castShadow>
            <sphereGeometry args={[r, 14, 14]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.92} />
          </mesh>
        ))}

        {/* Neck & Head */}
        <group ref={neckRef} position={[0, 0.095, 0.155]}>
          <group ref={headRef} position={[0, 0.065, 0.03]}>
            {/* Rounded Fluffy Spitz Skull */}
            <mesh castShadow>
              <sphereGeometry args={[0.104, 18, 18]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.88} />
            </mesh>
            {/* Cheek Fluff */}
            {[-0.072, 0.072].map((x, i) => (
              <mesh key={i} position={[x, -0.018, 0.015]} castShadow>
                <sphereGeometry args={[0.058, 12, 12]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.92} />
              </mesh>
            ))}

            {/* Tapered Spitz Muzzle */}
            <mesh position={[0, -0.022, 0.095]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <coneGeometry args={[0.044, 0.09, 14]} />
              <meshStandardMaterial color="#FAF7F2" roughness={0.85} />
            </mesh>
            {/* Dark Button Nose */}
            <mesh position={[0, -0.014, 0.142]}>
              <sphereGeometry args={[0.017, 10, 10]} />
              <meshStandardMaterial color="#1E1822" roughness={0.3} />
            </mesh>

            {/* Expressive Dark Eyes with Subtle Catchlights */}
            <mesh ref={eyeLRef} position={[-0.042, 0.018, 0.088]}>
              <sphereGeometry args={[0.015, 10, 10]} />
              <meshStandardMaterial color="#14101A" roughness={0.18} />
            </mesh>
            <mesh ref={eyeRRef} position={[0.042, 0.018, 0.088]}>
              <sphereGeometry args={[0.015, 10, 10]} />
              <meshStandardMaterial color="#14101A" roughness={0.18} />
            </mesh>

            {/* Pointed Upright Spitz Ears with Soft Pink Inner Ear */}
            <group ref={earLRef} position={[-0.064, 0.085, -0.005]} rotation={[0.1, 0, 0.16]}>
              <mesh castShadow>
                <coneGeometry args={[0.036, 0.092, 12]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.88} />
              </mesh>
              <mesh position={[0, -0.004, 0.014]}>
                <coneGeometry args={[0.021, 0.064, 10]} />
                <meshStandardMaterial color="#F4B8C8" roughness={0.82} />
              </mesh>
            </group>
            <group ref={earRRef} position={[0.064, 0.085, -0.005]} rotation={[0.1, 0, -0.16]}>
              <mesh castShadow>
                <coneGeometry args={[0.036, 0.092, 12]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.88} />
              </mesh>
              <mesh position={[0, -0.004, 0.014]}>
                <coneGeometry args={[0.021, 0.064, 10]} />
                <meshStandardMaterial color="#F4B8C8" roughness={0.82} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Lush Fluffy Curled Spitz Tail */}
        <group ref={tailRef} position={[0, 0.065, -0.155]}>
          <mesh position={[0, 0.075, -0.02]} rotation={[-0.5, 0, 0]} castShadow>
            <sphereGeometry args={[0.068, 14, 14]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.94} />
          </mesh>
          <mesh position={[0, 0.135, 0.035]} castShadow>
            <sphereGeometry args={[0.056, 12, 12]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.94} />
          </mesh>
          <mesh position={[0, 0.135, 0.085]} castShadow>
            <sphereGeometry args={[0.042, 10, 10]} />
            <meshStandardMaterial color="#FAF7F2" roughness={0.94} />
          </mesh>
        </group>

        {/* 4 Feathered Short-to-Medium Legs with Grounded Paws */}
        {[
          { ref: legFLRef, pos: [-0.064, -0.065, 0.1] as [number, number, number] },
          { ref: legFRRef, pos: [0.064, -0.065, 0.1] as [number, number, number] },
          { ref: legBLRef, pos: [-0.064, -0.065, -0.1] as [number, number, number] },
          { ref: legBRRef, pos: [0.064, -0.065, -0.1] as [number, number, number] },
        ].map((leg, i) => (
          <group key={i} ref={leg.ref} position={leg.pos}>
            <mesh position={[0, -0.062, 0]} castShadow>
              <capsuleGeometry args={[0.028, 0.078, 8, 12]} />
              <meshStandardMaterial color="#FCFAF7" roughness={0.88} />
            </mesh>
            <mesh position={[0, -0.118, 0.014]} castShadow>
              <sphereGeometry args={[0.027, 10, 10]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.85} />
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
