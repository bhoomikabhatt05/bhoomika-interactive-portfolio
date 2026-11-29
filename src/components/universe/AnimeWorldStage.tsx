"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { ProjectData } from "@/data/projects";
import CocoDog from "./CocoDog";
import LoadingScreen from "./LoadingScreen";
import { PanelType, UniverseTarget } from "./types";

interface AnimeWorldStageProps {
  projects: ProjectData[];
  activeTarget: UniverseTarget;
  selectedProjectId: string | null;
  reducedMotion: boolean;
  isTablet: boolean;
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
  onSelectProject: (project: ProjectData) => void;
  onSwitchToClassic: () => void;
  onWebGLUnavailable: () => void;
}

const STATION_TRANSFORMS: Record<UniverseTarget, { scale: number; x: number; y: number }> = {
  overview: { scale: 1.04, x: 0, y: 0 },
  about: { scale: 1.24, x: 6, y: 2 },
  experience: { scale: 1.26, x: -8, y: 7 },
  skills: { scale: 1.24, x: -4, y: 6 },
  contact: { scale: 1.24, x: -4, y: -1 },
  "project:b-easy": { scale: 1.26, x: -8, y: -2 },
  "project:safeher": { scale: 1.26, x: -8, y: -2 },
  "project:lumacare": { scale: 1.26, x: -8, y: -2 },
};

const HOTSPOTS: {
  id: Exclude<PanelType, null> | "projects";
  label: string;
  sub: string;
  left: string;
  top: string;
  accent: string;
}[] = [
  {
    id: "about",
    label: "About Me",
    sub: "Profile & Story",
    left: "34%",
    top: "61%",
    accent: "#F0A6CA",
  },
  {
    id: "skills",
    label: "Skills",
    sub: "6 Tech Categories",
    left: "56%",
    top: "27%",
    accent: "#B8A9E8",
  },
  {
    id: "contact",
    label: "Contact",
    sub: "Email · GitHub · LinkedIn",
    left: "63.5%",
    top: "52%",
    accent: "#FDBA74",
  },
  {
    id: "experience",
    label: "Experience",
    sub: "Infosys & Apple",
    left: "84%",
    top: "25%",
    accent: "#FDBA74",
  },
  {
    id: "projects",
    label: "Selected Projects",
    sub: "B-Easy · SafeHer · LumaCare",
    left: "82%",
    top: "49%",
    accent: "#F0A6CA",
  },
];

export default function AnimeWorldStage({
  projects,
  activeTarget,
  reducedMotion,
  isTablet,
  onSelectPanel,
  onSelectProject,
  onSwitchToClassic,
  onWebGLUnavailable,
}: AnimeWorldStageProps) {
  const [ready, setReady] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);

  const firstProject = projects.find((p) => p.public) ?? projects[0];

  const dustParticles = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        x: ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1,
        y: ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1,
        r: 1.2 + (i % 3) * 0.9,
        speed: 0.012 + (i % 5) * 0.004,
        phase: i * 0.9,
      })),
    []
  );

  // Real-time animated dust motes, twinkling stars, and coffee steam on overlay canvas
  useEffect(() => {
    const canvas = fxCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();
    const render = (now: number) => {
      const t = reducedMotion ? 0 : (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // 1. Floating golden-hour dust motes in sunbeam
      dustParticles.forEach((p) => {
        const px = ((p.x + Math.sin(t * 0.35 + p.phase) * 0.018) * w * 0.72) + w * 0.08;
        const py = (((p.y - t * p.speed) % 1 + 1) % 1) * h * 0.85;
        const alpha = 0.25 + 0.3 * Math.sin(t * 1.8 + p.phase);
        ctx.fillStyle = `rgba(255, 232, 185, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Gentle rising steam wisps over the ceramic coffee mug (desk right)
      for (let i = 0; i < 4; i++) {
        const cycle = (t * 0.32 + i * 0.25) % 1;
        const sx = w * 0.858 + Math.sin(t * 2.1 + i * 1.7) * 6;
        const sy = h * 0.54 - cycle * 38;
        const alpha = Math.sin(cycle * Math.PI) * 0.28;
        ctx.fillStyle = `rgba(255, 246, 235, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.5 + cycle * 6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [dustParticles, reducedMotion]);

  const targetTransform = STATION_TRANSFORMS[activeTarget] ?? STATION_TRANSFORMS.overview;
  const parallaxX = reducedMotion ? 0 : pointer.x * -1.4;
  const parallaxY = reducedMotion ? 0 : pointer.y * -1.1;

  return (
    <div
      className="relative h-dvh w-full overflow-hidden bg-[#1A1625] select-none"
      onPointerMove={(e) => {
        if (reducedMotion) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setPointer({ x: nx, y: ny });
      }}
    >
      {!ready && <LoadingScreen onSwitchToClassic={onSwitchToClassic} />}

      {/* 2.5D Parallax Anime Game World Container */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform"
        style={{
          transform: `scale(${targetTransform.scale}) translate3d(${targetTransform.x + parallaxX}%, ${targetTransform.y + parallaxY}%, 0)`,
        }}
      >
        {/* Layer 0: Hand-Painted Japanese Anime Bedroom & Study Background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/anime-world/room-interior.jpg"
          alt="Bhoomika Bhatt's Anime Studio Room"
          className="h-full w-full object-cover"
          onLoad={() => setReady(true)}
        />

        {/* Layer 1: Subtle Drifting Sunset Cloud Shimmer blended softly inside the Window */}
        <div
          className="pointer-events-none absolute overflow-hidden mix-blend-screen"
          style={{
            left: "7%",
            top: "8%",
            width: "33%",
            height: "41%",
            maskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 40%, transparent 92%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 75% at 50% 50%, black 40%, transparent 92%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/anime-world/sky-sunset.jpg"
            alt=""
            className="h-full w-full object-cover opacity-35"
            style={{
              transform: reducedMotion
                ? "scale(1.06)"
                : `scale(1.14) translate3d(${pointer.x * 2.0}%, ${pointer.y * 1.2}%, 0)`,
              transition: "transform 0.35s ease-out",
            }}
          />
        </div>

        {/* Layer 2a: Diagonal Golden-Hour Sunbeams */}
        <div
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={{
            background:
              "linear-gradient(122deg, rgba(255,212,155,0.22) 8%, rgba(255,196,148,0.08) 38%, transparent 62%)",
            animation: reducedMotion ? undefined : "pulse 6s ease-in-out infinite",
          }}
        />

        {/* Layer 2b: Warm Bedside Lamp & Fairy-Light Glow Halos */}
        <div
          className="pointer-events-none absolute rounded-full blur-xl"
          style={{
            left: "60.5%",
            top: "44%",
            width: "7%",
            height: "12%",
            background: "radial-gradient(circle, rgba(255,210,130,0.45) 0%, transparent 72%)",
            animation: reducedMotion ? undefined : "pulse 3.8s ease-in-out infinite",
          }}
        />
        <div
          className="pointer-events-none absolute rounded-full blur-md"
          style={{
            left: "48%",
            top: "24%",
            width: "18%",
            height: "9%",
            background: "radial-gradient(circle, rgba(255,224,155,0.22) 0%, transparent 75%)",
            animation: reducedMotion ? undefined : "pulse 4.5s ease-in-out infinite",
          }}
        />

        {/* Layer 2c: Real-time Dust Motes & Coffee Steam Overlay */}
        <canvas
          ref={fxCanvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Layer 3: Interactive Anime-Game World Hotspots */}
        {HOTSPOTS.map((spot) => {
          const isHovered = hoveredHotspot === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => {
                if (spot.id === "projects") {
                  if (firstProject) onSelectProject(firstProject);
                } else {
                  onSelectPanel(spot.id);
                }
              }}
              onMouseEnter={() => setHoveredHotspot(spot.id)}
              onMouseLeave={() => setHoveredHotspot(null)}
              style={{ left: spot.left, top: spot.top }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer focus:outline-none"
              aria-label={`Open ${spot.label}`}
            >
              <span className="relative flex h-7 w-7 items-center justify-center">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-45"
                  style={{ backgroundColor: spot.accent }}
                />
                <span
                  className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#FAF3E8] shadow-lg transition-transform duration-200 group-hover:scale-125"
                  style={{ backgroundColor: spot.accent }}
                />
              </span>
              <span
                className={`pointer-events-none absolute left-1/2 -top-11 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#0F1629]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF3E8] shadow-xl backdrop-blur-md transition-all duration-200 ${
                  isHovered ? "opacity-100 -translate-y-0.5" : "opacity-0 group-hover:opacity-100"
                }`}
              >
                {spot.label}
              </span>
            </button>
          );
        })}

        {/* Layer 4: Real-Time Animated Coco (White Indian Spitz) on the Foreground Rug */}
        <div
          className="pointer-events-auto absolute z-10"
          style={{
            left: "24%",
            bottom: "4%",
            width: "46%",
            height: "44%",
          }}
        >
          <Canvas
            shadows="soft"
            dpr={isTablet ? [1, 1.35] : [1, 1.75]}
            camera={{
              position: [0.35, 1.5, 3.45],
              fov: 34,
              near: 0.1,
              far: 20,
            }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
            }}
            onCreated={({ gl }) => {
              setReady(true);
              gl.setClearColor(0x000000, 0);
              gl.domElement.addEventListener("webglcontextlost", (e) => {
                e.preventDefault();
                onWebGLUnavailable();
              });
            }}
          >
            <hemisphereLight args={["#FFE7CE", "#6E5266", 1.25]} />
            <directionalLight
              position={[-3.2, 3.0, 1.5]}
              intensity={1.5}
              color="#FFE2BA"
              castShadow
            />
            <CocoDog reducedMotion={reducedMotion} />
          </Canvas>
        </div>
      </div>

      {/* Subtle Cinematic Anime Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(16, 12, 24, 0.42) 100%)",
        }}
      />
    </div>
  );
}
