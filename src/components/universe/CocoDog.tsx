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

const COCO_LINES = [
  "Hi! I'm Coco. I supervise the coding around here.",
  "Woof! Click the monitors to explore B-Easy & SafeHer.",
  "Just taking a quick break by the night window.",
];

// Walkable floor bounds avoiding bed (x < -1.25), desk (x > 1.45), and walls
const WALK_MIN_X = -1.05;
const WALK_MAX_X = 1.3;
const WALK_MIN_Z = -2.4;
const WALK_MAX_Z = 1.8;

const CUSHION_POS = new THREE.Vector2(-0.85, -1.95);
const WINDOW_POS = new THREE.Vector2(0.1, -2.35);
const DESK_POS = new THREE.Vector2(1.15, -0.55);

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
  const [speech, setSpeech] = useState<string | null>(null);
  const lineIndexRef = useRef(0);
  const speechTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Autonomous AI state machine
  const ai = useRef({
    state: "sit" as CocoState,
    timer: 3.5,
    pos: new THREE.Vector2(-0.65, -1.35),
    target: new THREE.Vector2(0.4, -0.6),
    yaw: 0.45,
    speed: 0,
    walkPhase: 0,
    blinkTimer: 2.8,
    isBlinking: false,
    headLookTimer: 0,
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

    if (r < 0.36) {
      cur.state = "walk";
      const destChoice = Math.random();
      if (destChoice < 0.28) {
        cur.target.copy(CUSHION_POS);
      } else if (destChoice < 0.52) {
        cur.target.copy(WINDOW_POS);
      } else if (destChoice < 0.74) {
        cur.target.copy(DESK_POS);
      } else {
        cur.target.set(
          WALK_MIN_X + Math.random() * (WALK_MAX_X - WALK_MIN_X),
          WALK_MIN_Z + Math.random() * (WALK_MAX_Z - WALK_MIN_Z)
        );
      }
      cur.timer = 9.0;
    } else if (r < 0.54) {
      cur.state = "sit";
      cur.timer = 4.5 + Math.random() * 4.5;
    } else if (r < 0.68) {
      cur.state = "lie";
      cur.timer = 5.0 + Math.random() * 5.0;
    } else if (r < 0.78) {
      cur.state = "sleep";
      cur.timer = 6.5 + Math.random() * 6.0;
    } else if (r < 0.88) {
      cur.state = "sniff";
      cur.timer = 3.0 + Math.random() * 2.0;
    } else if (r < 0.94) {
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

      // Locomotion when walking
      if (cur.state === "walk") {
        const dx = cur.target.x - cur.pos.x;
        const dz = cur.target.y - cur.pos.y;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.14) {
          cur.speed = THREE.MathUtils.lerp(cur.speed, 0, delta * 6);
          if (cur.pos.distanceTo(CUSHION_POS) < 0.3) {
            cur.state = Math.random() < 0.6 ? "sleep" : "lie";
            cur.timer = 7.0 + Math.random() * 5.0;
          } else if (cur.pos.distanceTo(WINDOW_POS) < 0.3) {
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

          const targetSpeed = dist > 0.45 ? 0.58 : 0.32;
          cur.speed = THREE.MathUtils.lerp(cur.speed, targetSpeed, delta * 4.0);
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
          cur.walkPhase += cur.speed * delta * 14.0;
        }
      } else {
        cur.speed = THREE.MathUtils.lerp(cur.speed, 0, delta * 6);
        if (cur.state === "lookWindow") {
          const targetYaw = Math.PI;
          let diff = targetYaw - cur.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          cur.yaw += diff * Math.min(1, delta * 3.0);
        }
      }

      // Natural blinking
      cur.blinkTimer -= delta;
      if (cur.blinkTimer <= 0) {
        if (cur.isBlinking) {
          cur.isBlinking = false;
          cur.blinkTimer = 2.4 + Math.random() * 3.2;
        } else {
          cur.isBlinking = true;
          cur.blinkTimer = 0.14;
        }
      }
    }

    // Apply root position & facing
    rootRef.current.position.set(cur.pos.x, 0, cur.pos.y);
    rootRef.current.rotation.y = cur.yaw;

    // Pose targets (body height, body pitch, leg angles, head pitch/yaw)
    let targetBodyY = 0.24;
    let targetBodyPitch = 0;
    let targetFL = 0;
    let targetFR = 0;
    let targetBL = 0;
    let targetBR = 0;
    let targetHeadPitch = 0;
    let targetHeadYaw = 0;
    let targetHeadRoll = 0;
    let tailWagSpeed = 3.2;
    let tailWagAmp = 0.18;

    if (cur.state === "walk" && cur.speed > 0.05) {
      const p = cur.walkPhase;
      const stride = Math.min(0.48, cur.speed * 0.85);
      targetFL = Math.sin(p) * stride;
      targetBR = Math.sin(p) * stride;
      targetFR = Math.sin(p + Math.PI) * stride;
      targetBL = Math.sin(p + Math.PI) * stride;
      targetBodyY = 0.24 + Math.abs(Math.sin(p)) * 0.018;
      targetBodyPitch = Math.sin(p * 2) * 0.03;
      tailWagSpeed = 6.0;
      tailWagAmp = 0.22;
    } else if (cur.state === "sit") {
      targetBodyY = 0.19;
      targetBodyPitch = -0.32;
      targetFL = 0.22;
      targetFR = 0.22;
      targetBL = -0.85;
      targetBR = -0.85;
      targetHeadPitch = 0.22;
      targetHeadRoll = Math.sin(t * 0.7) * 0.06;
    } else if (cur.state === "lie" || cur.state === "sleep") {
      targetBodyY = 0.105;
      targetBodyPitch = 0.04;
      targetFL = 1.15;
      targetFR = 1.15;
      targetBL = -1.15;
      targetBR = -1.15;
      targetHeadPitch = cur.state === "sleep" ? 0.35 : 0.06;
      tailWagSpeed = cur.state === "sleep" ? 0.8 : 2.0;
      tailWagAmp = cur.state === "sleep" ? 0.03 : 0.1;
    } else if (cur.state === "sniff") {
      targetHeadPitch = 0.55 + Math.sin(t * 9) * 0.08;
      targetHeadYaw = Math.sin(t * 3.5) * 0.22;
      tailWagSpeed = 5.0;
    } else if (cur.state === "stretch") {
      targetBodyY = 0.17;
      targetBodyPitch = 0.28;
      targetFL = 0.65;
      targetFR = 0.65;
      targetBL = -0.25;
      targetBR = -0.25;
      targetHeadPitch = -0.25;
    } else if (cur.state === "lookWindow") {
      targetHeadPitch = -0.18;
      targetHeadYaw = Math.sin(t * 0.6) * 0.15;
    } else {
      targetHeadYaw = Math.sin(t * 0.8) * 0.18;
    }

    if (cur.reactedTimer > 0) {
      tailWagSpeed = 10.0;
      tailWagAmp = 0.38;
      targetHeadRoll = 0.18;
    }

    const breathe = reducedMotion ? 0 : Math.sin(t * (cur.state === "sleep" ? 1.4 : 2.6)) * 0.008;
    const lerpRate = Math.min(1, delta * 7.5);

    bodyRef.current.position.y = THREE.MathUtils.lerp(
      bodyRef.current.position.y,
      targetBodyY + breathe,
      lerpRate
    );
    bodyRef.current.rotation.x = THREE.MathUtils.lerp(
      bodyRef.current.rotation.x,
      targetBodyPitch,
      lerpRate
    );

    if (legFLRef.current) legFLRef.current.rotation.x = THREE.MathUtils.lerp(legFLRef.current.rotation.x, targetFL, lerpRate);
    if (legFRRef.current) legFRRef.current.rotation.x = THREE.MathUtils.lerp(legFRRef.current.rotation.x, targetFR, lerpRate);
    if (legBLRef.current) legBLRef.current.rotation.x = THREE.MathUtils.lerp(legBLRef.current.rotation.x, targetBL, lerpRate);
    if (legBRRef.current) legBRRef.current.rotation.x = THREE.MathUtils.lerp(legBRRef.current.rotation.x, targetBR, lerpRate);

    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetHeadPitch, lerpRate);
    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetHeadYaw, lerpRate);
    headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetHeadRoll, lerpRate);

    // Blinking / sleeping eyes
    const eyeScaleY = cur.state === "sleep" || cur.isBlinking ? 0.12 : 1.0;
    if (eyeLRef.current) eyeLRef.current.scale.y = eyeScaleY;
    if (eyeRRef.current) eyeRRef.current.scale.y = eyeScaleY;

    // Ear twitch & tail wag
    if (!reducedMotion) {
      if (earLRef.current) earLRef.current.rotation.z = 0.18 + Math.sin(t * 2.1) * 0.04;
      if (earRRef.current) earRRef.current.rotation.z = -0.18 - Math.sin(t * 2.5) * 0.04;
      if (tailRef.current) {
        tailRef.current.rotation.z = Math.sin(t * tailWagSpeed) * tailWagAmp;
      }
    }

    // Contact shadow follows posture
    if (shadowRef.current) {
      const sScale = cur.state === "lie" || cur.state === "sleep" ? 1.25 : 1.0;
      shadowRef.current.scale.set(sScale, sScale, 1);
    }
  });

  const handleCocoClick = () => {
    ai.current.reactedTimer = 3.5;
    if (ai.current.state === "sleep" || ai.current.state === "lie") {
      ai.current.state = "sit";
      ai.current.timer = 5.0;
    }
    const line = COCO_LINES[lineIndexRef.current % COCO_LINES.length];
    lineIndexRef.current += 1;
    setSpeech(line);
    if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    speechTimerRef.current = setTimeout(() => setSpeech(null), 4500);
  };

  return (
    <group
      ref={rootRef}
      position={[-0.65, 0, -1.35]}
      onClick={(e) => {
        e.stopPropagation();
        handleCocoClick();
      }}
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
      {/* Dynamic Contact Shadow on Floor */}
      <mesh ref={shadowRef} position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.26, 24]} />
        <meshBasicMaterial color="#060812" transparent opacity={0.42} />
      </mesh>

      {/* Articulated White Indian Spitz Body */}
      <group ref={bodyRef} position={[0, 0.24, 0]}>
        {/* Main Torso (fluffy white coat) */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <capsuleGeometry args={[0.115, 0.22, 10, 20]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.92} metalness={0.02} />
        </mesh>

        {/* Thick Indian Spitz Neck & Chest Ruff */}
        <mesh position={[0, 0.035, 0.13]} castShadow>
          <sphereGeometry args={[0.135, 20, 20]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.94} />
        </mesh>
        <mesh position={[0, -0.02, 0.145]} castShadow>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial color="#FAF7F2" roughness={0.95} />
        </mesh>

        {/* Neck & Head */}
        <group ref={neckRef} position={[0, 0.11, 0.15]}>
          <group ref={headRef}>
            {/* Rounded Spitz Cranium */}
            <mesh castShadow>
              <sphereGeometry args={[0.105, 22, 22]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
            </mesh>

            {/* Cheek fluff */}
            <mesh position={[-0.065, -0.02, 0.02]}>
              <sphereGeometry args={[0.062, 14, 14]} />
              <meshStandardMaterial color="#FAF7F2" roughness={0.94} />
            </mesh>
            <mesh position={[0.065, -0.02, 0.02]}>
              <sphereGeometry args={[0.062, 14, 14]} />
              <meshStandardMaterial color="#FAF7F2" roughness={0.94} />
            </mesh>

            {/* Tapered Spitz Muzzle */}
            <mesh position={[0, -0.022, 0.095]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <coneGeometry args={[0.048, 0.095, 16]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.88} />
            </mesh>

            {/* Glossy Black Nose */}
            <mesh position={[0, -0.015, 0.142]}>
              <sphereGeometry args={[0.016, 12, 12]} />
              <meshStandardMaterial color="#141418" roughness={0.25} metalness={0.2} />
            </mesh>

            {/* Expressive Dark Eyes */}
            <mesh ref={eyeLRef} position={[-0.042, 0.02, 0.085]}>
              <sphereGeometry args={[0.016, 12, 12]} />
              <meshStandardMaterial color="#111116" roughness={0.15} />
            </mesh>
            <mesh ref={eyeRRef} position={[0.042, 0.02, 0.085]}>
              <sphereGeometry args={[0.016, 12, 12]} />
              <meshStandardMaterial color="#111116" roughness={0.15} />
            </mesh>

            {/* Upright Triangular Pointed Spitz Ears */}
            <group ref={earLRef} position={[-0.058, 0.095, -0.01]} rotation={[0.1, 0, 0.18]}>
              <mesh castShadow>
                <coneGeometry args={[0.036, 0.095, 12]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.88} />
              </mesh>
              <mesh position={[0, -0.005, 0.016]}>
                <coneGeometry args={[0.02, 0.065, 10]} />
                <meshStandardMaterial color="#F5C2D1" roughness={0.8} />
              </mesh>
            </group>
            <group ref={earRRef} position={[0.058, 0.095, -0.01]} rotation={[0.1, 0, -0.18]}>
              <mesh castShadow>
                <coneGeometry args={[0.036, 0.095, 12]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.88} />
              </mesh>
              <mesh position={[0, -0.005, 0.016]}>
                <coneGeometry args={[0.02, 0.065, 10]} />
                <meshStandardMaterial color="#F5C2D1" roughness={0.8} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Curled Fluffy Spitz Tail */}
        <group ref={tailRef} position={[0, 0.075, -0.17]}>
          <mesh position={[0, 0.065, -0.02]} rotation={[-0.65, 0, 0]} castShadow>
            <capsuleGeometry args={[0.042, 0.09, 8, 14]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.125, 0.045]} rotation={[0.45, 0, 0]} castShadow>
            <sphereGeometry args={[0.056, 14, 14]} />
            <meshStandardMaterial color="#FAF7F2" roughness={0.96} />
          </mesh>
        </group>

        {/* 4 Articulated Legs */}
        {[
          { ref: legFLRef, pos: [-0.07, -0.08, 0.12] as [number, number, number] },
          { ref: legFRRef, pos: [0.07, -0.08, 0.12] as [number, number, number] },
          { ref: legBLRef, pos: [-0.07, -0.08, -0.12] as [number, number, number] },
          { ref: legBRRef, pos: [0.07, -0.08, -0.12] as [number, number, number] },
        ].map((leg, idx) => (
          <group key={idx} ref={leg.ref} position={leg.pos}>
            <mesh position={[0, -0.065, 0]} castShadow>
              <capsuleGeometry args={[0.026, 0.1, 8, 12]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
            </mesh>
            <mesh position={[0, -0.13, 0.012]} castShadow>
              <sphereGeometry args={[0.026, 10, 10]} />
              <meshStandardMaterial color="#FAF7F2" roughness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Charming Speech Bubble or Subtle Hover Hint */}
      {(speech || hovered) && (
        <Html position={[0, 0.62, 0]} center distanceFactor={4.5}>
          <div className="pointer-events-none max-w-[220px] rounded-2xl border border-[#FAF3E8]/20 bg-[#121A30]/95 px-3.5 py-2 text-center shadow-xl backdrop-blur-md">
            <p className="text-[11px] font-medium leading-snug text-[#FAF3E8]">
              {speech ?? "Coco · Indian Spitz (Click to say hi)"}
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}
