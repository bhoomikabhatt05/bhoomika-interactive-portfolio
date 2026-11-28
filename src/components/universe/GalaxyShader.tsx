"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv - 0.5;
    float r = length(uv);
    float angle = atan(uv.y, uv.x);

    // Subtle spiral arm warp
    float swirl = angle + 2.4 / (r + 0.35) - uTime * 0.04;
    vec2 swirledUv = vec2(cos(swirl), sin(swirl)) * r * 3.2;

    float n1 = fbm(swirledUv + vec2(uTime * 0.015, -uTime * 0.01));
    float n2 = fbm(swirledUv * 1.8 - vec2(n1 * 0.8));

    vec3 deepSpace = vec3(0.02, 0.025, 0.07);
    vec3 indigo = vec3(0.11, 0.09, 0.32);
    vec3 electricBlue = vec3(0.12, 0.52, 0.92);
    vec3 violet = vec3(0.48, 0.22, 0.82);
    vec3 softPink = vec3(0.92, 0.36, 0.72);
    vec3 warmCore = vec3(1.0, 0.86, 0.78);

    vec3 col = deepSpace;
    col = mix(col, indigo, smoothstep(0.15, 0.75, n1));
    col = mix(col, electricBlue, smoothstep(0.35, 0.85, n2) * 0.75);
    col = mix(col, violet, smoothstep(0.42, 0.9, n1 * n2 * 1.6) * 0.85);
    col = mix(col, softPink, smoothstep(0.55, 0.95, n2) * smoothstep(0.65, 0.05, r) * 0.9);

    // Luminous galactic core
    float core = exp(-r * 5.2);
    col += warmCore * core * 0.95;

    // Crisp procedural starfield
    vec2 starGrid = floor(vUv * 160.0);
    float starVal = hash(starGrid);
    if (starVal > 0.992) {
      vec2 starPos = fract(vUv * 160.0) - 0.5;
      float d = length(starPos);
      float twinkle = 0.65 + 0.35 * sin(uTime * 2.0 + starVal * 100.0);
      col += vec3(0.85, 0.92, 1.0) * smoothstep(0.35, 0.0, d) * twinkle;
    }

    // Soft radial vignette
    col *= smoothstep(0.85, 0.15, r * 0.85);
    gl_FragColor = vec4(col * uIntensity, 1.0);
  }
`;

interface GalaxyShaderProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  args: [number, number];
  intensity?: number;
  reducedMotion: boolean;
  isCircle?: boolean;
  circleRadius?: number;
}

export default function GalaxyShader({
  position,
  rotation = [0, 0, 0],
  args,
  intensity = 1.0,
  reducedMotion,
  isCircle = false,
  circleRadius = 2.0,
}: GalaxyShaderProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: intensity },
    }),
    [intensity]
  );

  useFrame((_, delta) => {
    if (!reducedMotion && matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh position={position} rotation={rotation}>
      {isCircle ? (
        <circleGeometry args={[circleRadius, 64]} />
      ) : (
        <planeGeometry args={args} />
      )}
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}
