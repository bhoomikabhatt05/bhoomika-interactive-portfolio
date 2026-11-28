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
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    // Deep twilight indigo to muted dusty rose/amber horizon
    vec3 zenith = vec3(0.045, 0.065, 0.145);
    vec3 midSky = vec3(0.115, 0.125, 0.255);
    vec3 horizon = vec3(0.28, 0.19, 0.30);

    vec3 col = mix(horizon, midSky, smoothstep(0.15, 0.58, uv.y));
    col = mix(col, zenith, smoothstep(0.52, 0.95, uv.y));

    // Soft anime twilight clouds drifting slowly
    float cloud = fbm(vec2(uv.x * 4.5 + uTime * 0.008, uv.y * 3.0));
    float cloudMask = smoothstep(0.45, 0.8, cloud) * smoothstep(0.2, 0.75, uv.y) * 0.28;
    col = mix(col, vec3(0.48, 0.42, 0.62), cloudMask);

    // Glowing crescent moon (upper-left sky)
    vec2 moonCenter = vec2(0.38, 0.72);
    vec2 aspect = vec2(1.75, 1.0);
    float dMoon = length((uv - moonCenter) * aspect);
    float dCut = length((uv - (moonCenter + vec2(0.018, 0.012))) * aspect);
    float crescent = smoothstep(0.046, 0.041, dMoon) * (1.0 - smoothstep(0.042, 0.037, dCut));
    float halo = exp(-dMoon * 9.5) * 0.42;
    col += vec3(1.0, 0.96, 0.88) * crescent * 1.15;
    col += vec3(0.68, 0.78, 0.98) * halo;

    // Subtle crisp twinkling stars
    vec2 grid = floor(uv * 180.0);
    float s = hash(grid);
    if (s > 0.993 && uv.y > 0.35) {
      vec2 f = fract(uv * 180.0) - 0.5;
      float twinkle = 0.55 + 0.45 * sin(uTime * 1.8 + s * 80.0);
      col += vec3(0.95, 0.95, 1.0) * smoothstep(0.32, 0.0, length(f)) * twinkle;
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
    const bw = 34 + Math.floor(r1 * 56);
    const bh = 110 + Math.floor(r2 * 260);
    const by = h - bh;

    ctx.fillStyle = silhouetteColor;
    ctx.fillRect(x, by, bw - 3, bh);

    // Rooftop water tower or spire on taller buildings
    if (bh > 240 && r1 > 0.55) {
      ctx.fillRect(x + bw * 0.45, by - 26, 3, 26);
      ctx.fillStyle = "#F08080";
      ctx.fillRect(x + bw * 0.45, by - 28, 3, 3);
      ctx.fillStyle = silhouetteColor;
    }

    // Warm lit apartment windows
    const cols = Math.floor((bw - 12) / 10);
    const rows = Math.floor((bh - 18) / 14);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wr = Math.abs(Math.sin((idx * 100 + r * 13 + c * 7 + seed) * 45.164) * 43758.5453) % 1;
        if (wr < windowDensity) {
          ctx.fillStyle =
            wr < windowDensity * 0.65
              ? "rgba(255, 214, 148, 0.85)"
              : wr < windowDensity * 0.88
              ? "rgba(250, 243, 232, 0.72)"
              : "rgba(184, 169, 232, 0.55)";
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

  const farCityTex = useMemo(() => createCityLayerTexture(1, "#161B33", 0.22), []);
  const midCityTex = useMemo(() => createCityLayerTexture(2, "#111529", 0.3), []);

  useEffect(() => {
    return () => {
      farCityTex?.dispose();
      midCityTex?.dispose();
    };
  }, [farCityTex, midCityTex]);

  const dustCount = isTablet ? 35 : 75;
  const dustPositions = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const s1 = Math.sin(i * 45.164) * 43758.5453;
      const s2 = Math.sin(i * 93.989) * 43758.5453;
      const s3 = Math.sin(i * 19.123) * 43758.5453;
      pos[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 6.8;
      pos[i * 3 + 1] = 0.4 + (s2 - Math.floor(s2)) * 2.9;
      pos[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 6.8;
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
      dustRef.current.rotation.y = Math.sin(t * 0.05) * 0.04;
      dustRef.current.position.y = Math.sin(t * 0.22) * 0.035;
    }
  });

  return (
    <group>
      <color attach="background" args={["#0D1122"]} />
      <fog attach="fog" args={["#151A32", 12, 34]} />

      {/* Realistic Interior + Moonlight Reflection Probe */}
      <Environment resolution={256}>
        <group>
          {/* Cool moonlight entering from the left window */}
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#A5C4F5"
            scale={[8, 4.5, 1]}
            position={[-6, 2.2, -0.5]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Warm amber practical ceiling & lamp bounce */}
          <Lightformer
            form="circle"
            intensity={2.2}
            color="#FFCB8E"
            scale={[5, 5, 1]}
            position={[0.5, 3.8, -0.5]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Soft dusty-rose warm wall bounce */}
          <Lightformer
            form="rect"
            intensity={1.3}
            color="#E8B4C8"
            scale={[5, 2.5, 1]}
            position={[3.5, 1.8, -2.5]}
            rotation={[0, -Math.PI / 4, 0]}
          />
        </group>
      </Environment>

      {/* Layered Interior Lighting */}
      <hemisphereLight args={["#DCD6EE", "#2D2129", 0.9]} />

      {/* Cool moonlight casting soft shadows across the oak floor */}
      <directionalLight
        position={[-6.5, 3.8, -0.6]}
        intensity={1.55}
        color="#B8D0FA"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-5.5}
        shadow-camera-right={5.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-5.5}
        shadow-bias={-0.0004}
      />

      {/* Warm ambient interior fill so wood, linen & plaster textures read clearly */}
      <pointLight
        position={[0.4, 3.55, 0.2]}
        intensity={2.6}
        distance={14}
        decay={1.5}
        color="#FFE2C2"
      />

      {/* Anime Twilight Sky Backdrop outside the Left Window */}
      <mesh position={[-14.5, 2.4, -0.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[28, 14]} />
        <shaderMaterial
          ref={skyMatRef}
          vertexShader={skyVertexShader}
          fragmentShader={skyFragmentShader}
          uniforms={skyUniforms}
          depthWrite={false}
        />
      </mesh>

      {/* Distant City Skyline Layer 1 */}
      <mesh position={[-11.5, 1.25, -0.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[22, 6.2]} />
        <meshBasicMaterial
          map={farCityTex ?? undefined}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Midground City Skyline Layer 2 */}
      <mesh position={[-8.8, 0.95, -0.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[18, 5.2]} />
        <meshBasicMaterial
          map={midCityTex ?? undefined}
          transparent
          opacity={0.98}
        />
      </mesh>

      {/* Subtle Golden Dust Motes */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.022}
          color="#FDE6B8"
          transparent
          opacity={0.38}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
