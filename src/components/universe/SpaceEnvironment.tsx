"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface SpaceEnvironmentProps {
  reducedMotion: boolean;
  isTablet: boolean;
}

const skyVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragmentShader = /* glsl */ `
  uniform float uTime;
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
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;

    // Makoto Shinkai twilight gradient: deep indigo -> lavender-violet -> warm peach-rose horizon
    vec3 zenith = vec3(0.08, 0.11, 0.25);
    vec3 midSky = vec3(0.24, 0.21, 0.42);
    vec3 warmHorizon = vec3(0.68, 0.40, 0.45);
    vec3 glowHorizon = vec3(0.95, 0.68, 0.54);

    vec3 col = mix(glowHorizon, warmHorizon, smoothstep(0.05, 0.28, uv.y));
    col = mix(col, midSky, smoothstep(0.25, 0.58, uv.y));
    col = mix(col, zenith, smoothstep(0.55, 0.95, uv.y));

    // Painted drifting anime clouds with warm undersides
    float c1 = fbm(vec2(uv.x * 4.2 + uTime * 0.008, uv.y * 3.2));
    float cMask = smoothstep(0.46, 0.78, c1) * smoothstep(0.15, 0.75, uv.y);
    vec3 cloudCol = mix(vec3(0.96, 0.69, 0.65), vec3(0.46, 0.42, 0.66), smoothstep(0.25, 0.72, uv.y));
    col = mix(col, cloudCol, cMask * 0.55);

    // Glowing crescent moon
    vec2 moonCenter = vec2(0.42, 0.74);
    vec2 aspect = vec2(1.75, 1.0);
    float dMoon = length((uv - moonCenter) * aspect);
    float dCut = length((uv - (moonCenter + vec2(0.017, 0.011))) * aspect);
    float crescent = smoothstep(0.044, 0.039, dMoon) * (1.0 - smoothstep(0.04, 0.035, dCut));
    float halo = exp(-dMoon * 8.5) * 0.45;
    col += vec3(1.0, 0.97, 0.9) * crescent * 1.1;
    col += vec3(0.75, 0.82, 1.0) * halo;

    // Crisp twinkling stars in upper sky
    vec2 grid = floor(uv * 170.0);
    float s = hash(grid);
    if (s > 0.992 && uv.y > 0.42) {
      vec2 f = fract(uv * 170.0) - 0.5;
      float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + s * 80.0);
      col += vec3(1.0, 0.98, 0.94) * smoothstep(0.32, 0.0, length(f)) * twinkle;
    }

    // Occasional anime shooting star gliding across upper twilight sky
    float meteorCycle = mod(uTime * 0.22, 1.0);
    if (meteorCycle < 0.28) {
      float p = meteorCycle / 0.28;
      vec2 head = vec2(0.18 + p * 0.52, 0.88 - p * 0.24);
      vec2 dir = normalize(vec2(0.52, -0.24));
      vec2 toUv = uv - head;
      float proj = dot(toUv, -dir);
      float perp = length(toUv + dir * clamp(proj, 0.0, 0.14));
      float streak = smoothstep(0.004, 0.0, perp) * smoothstep(0.14, 0.0, proj) * step(0.0, proj);
      float fade = sin(p * 3.14159);
      col += vec3(1.0, 0.94, 0.85) * streak * fade * 1.3;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

function createCityLayerTexture(
  seed: number,
  silhouetteColor: string,
  windowDensity: number
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, w, h);

  let x = 0;
  let idx = 0;
  while (x < w) {
    const r1 = Math.abs(Math.sin((idx + seed * 17) * 12.9898) * 43758.5453) % 1;
    const r2 = Math.abs(Math.sin((idx + seed * 31) * 78.233) * 43758.5453) % 1;
    const bw = 36 + Math.floor(r1 * 52);
    const bh = 95 + Math.floor(r2 * 220);
    const by = h - bh;

    ctx.fillStyle = silhouetteColor;
    ctx.fillRect(x, by, bw - 3, bh);

    const cols = Math.floor((bw - 12) / 10);
    const rows = Math.floor((bh - 18) / 14);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wr = Math.abs(Math.sin((idx * 100 + r * 13 + c * 7 + seed) * 45.164) * 43758.5453) % 1;
        if (wr < windowDensity) {
          ctx.fillStyle =
            wr < windowDensity * 0.7
              ? "rgba(255, 218, 152, 0.9)"
              : "rgba(255, 244, 224, 0.75)";
          ctx.fillRect(x + 7 + c * 10, by + 10 + r * 14, 5, 7);
        }
      }
    }

    x += bw;
    idx++;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export default function SpaceEnvironment({
  reducedMotion,
  isTablet,
}: SpaceEnvironmentProps) {
  const skyUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const skyMatRef = useRef<THREE.ShaderMaterial>(null);
  const dustRef = useRef<THREE.Points>(null);
  const shaftRef = useRef<THREE.MeshBasicMaterial>(null);

  const farCityTex = useMemo(() => createCityLayerTexture(1, "#2A2542", 0.25), []);
  const midCityTex = useMemo(() => createCityLayerTexture(2, "#1E1B33", 0.34), []);

  useEffect(() => {
    return () => {
      farCityTex?.dispose();
      midCityTex?.dispose();
    };
  }, [farCityTex, midCityTex]);

  const dustCount = isTablet ? 30 : 65;
  const dustPositions = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const s1 = Math.sin(i * 45.164) * 43758.5453;
      const s2 = Math.sin(i * 93.989) * 43758.5453;
      const s3 = Math.sin(i * 19.123) * 43758.5453;
      pos[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 5.2;
      pos[i * 3 + 1] = 0.4 + (s2 - Math.floor(s2)) * 2.4;
      pos[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 4.8;
    }
    return pos;
  }, [dustCount]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (skyMatRef.current) {
      skyMatRef.current.uniforms.uTime.value = t;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y = Math.sin(t * 0.07) * 0.06;
      dustRef.current.position.y = Math.sin(t * 0.35) * 0.045;
    }
    if (shaftRef.current) {
      shaftRef.current.opacity = 0.05 + Math.sin(t * 0.65) * 0.015;
    }
  });

  return (
    <group>
      <color attach="background" args={["#1A182B"]} />
      <fog attach="fog" args={["#231E36", 12, 32]} />

      <Environment resolution={256}>
        <group>
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#D4B8E8"
            scale={[7, 4, 1]}
            position={[-5, 2.0, -0.3]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="circle"
            intensity={2.4}
            color="#FFD7A8"
            scale={[5, 5, 1]}
            position={[0.2, 3.0, -0.2]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {/* Warm Anime Interior Illumination */}
      <hemisphereLight args={["#F4E6DC", "#3A2C34", 1.15]} />

      {/* Diagonal Twilight Window Light casting soft shadows across the oak floor */}
      <directionalLight
        position={[-5.2, 3.2, -0.3]}
        intensity={1.75}
        color="#E6C9F0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-4.2}
        shadow-camera-right={4.2}
        shadow-camera-top={4.2}
        shadow-camera-bottom={-4.2}
        shadow-bias={-0.0004}
      />

      {/* Warm Overhead Pendant Lamp Fill */}
      <pointLight
        position={[0.15, 2.75, 0.1]}
        intensity={3.1}
        distance={11}
        decay={1.4}
        color="#FFE0B5"
      />

      {/* Makoto Shinkai Twilight Sky Backdrop outside Left Window */}
      <mesh position={[-11.5, 2.0, -0.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[22, 11]} />
        <shaderMaterial
          ref={skyMatRef}
          vertexShader={skyVertexShader}
          fragmentShader={skyFragmentShader}
          uniforms={skyUniforms}
          depthWrite={false}
        />
      </mesh>

      {/* Distant City Layer 1 */}
      <mesh position={[-9.2, 1.05, -0.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[17, 4.8]} />
        <meshBasicMaterial map={farCityTex ?? undefined} transparent opacity={0.9} />
      </mesh>

      {/* Midground City Layer 2 */}
      <mesh position={[-7.1, 0.85, -0.4]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[14, 4.0]} />
        <meshBasicMaterial map={midCityTex ?? undefined} transparent opacity={0.98} />
      </mesh>

      {/* Subtle Diagonal Twilight Light Shafts entering Window */}
      <mesh position={[-1.95, 1.3, -0.25]} rotation={[0, 0, -0.68]}>
        <planeGeometry args={[2.6, 3.2]} />
        <meshBasicMaterial
          ref={shaftRef}
          color="#F5D0C5"
          transparent
          opacity={0.055}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Gentle Dust Motes in the Sunbeam/Moonbeam */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#FFE8C2"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
