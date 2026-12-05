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

const STATION_CAMERA: Record<UniverseTarget, { zoom: number; panX: number; panY: number }> = {
  overview: { zoom: 1.0, panX: 0, panY: 0 },
  about: { zoom: 1.18, panX: 7, panY: -2 },
  experience: { zoom: 1.22, panX: -9, panY: 7 },
  skills: { zoom: 1.2, panX: -3, panY: 6 },
  contact: { zoom: 1.2, panX: -3, panY: -1 },
  "project:b-easy": { zoom: 1.22, panX: -9, panY: -2 },
  "project:safeher": { zoom: 1.22, panX: -9, panY: -2 },
  "project:lumacare": { zoom: 1.22, panX: -9, panY: -2 },
};

interface InteractiveObjectZone {
  id: Exclude<PanelType, null> | "projects";
  label: string;
  subtitle: string;
  left: string;
  top: string;
  width: string;
  height: string;
  accent: string;
  glowColor: string;
}

const INTERACTIVE_OBJECTS: InteractiveObjectZone[] = [
  {
    id: "about",
    label: "About Me",
    subtitle: "Bed & Reading Nook",
    left: "16%",
    top: "47%",
    width: "38%",
    height: "33%",
    accent: "#F0A6CA",
    glowColor: "rgba(240, 166, 202, 0.26)",
  },
  {
    id: "skills",
    label: "Skills",
    subtitle: "Bookshelf & Collectibles",
    left: "46%",
    top: "13%",
    width: "22%",
    height: "23%",
    accent: "#B8A9E8",
    glowColor: "rgba(184, 169, 232, 0.26)",
  },
  {
    id: "contact",
    label: "Contact",
    subtitle: "Bedside Lamp & Nightstand",
    left: "58%",
    top: "43%",
    width: "10%",
    height: "28%",
    accent: "#FDBA74",
    glowColor: "rgba(253, 186, 116, 0.3)",
  },
  {
    id: "experience",
    label: "Experience",
    subtitle: "Polaroid Corkboard",
    left: "76%",
    top: "14%",
    width: "19%",
    height: "25%",
    accent: "#FDBA74",
    glowColor: "rgba(253, 186, 116, 0.26)",
  },
  {
    id: "projects",
    label: "Projects",
    subtitle: "MacBook & Studio Display",
    left: "66%",
    top: "33%",
    width: "31%",
    height: "33%",
    accent: "#F0A6CA",
    glowColor: "rgba(240, 166, 202, 0.26)",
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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [dragStateVal, setDragStateVal] = useState<{ target: UniverseTarget; x: number; y: number }>({
    target: activeTarget,
    x: 0,
    y: 0,
  });
  const [zoomStateVal, setZoomStateVal] = useState<{ target: UniverseTarget; value: number }>({
    target: activeTarget,
    value: 0,
  });
  const [hoveredObj, setHoveredObj] = useState<string | null>(null);

  const dragOffset =
    dragStateVal.target === activeTarget ? { x: dragStateVal.x, y: dragStateVal.y } : { x: 0, y: 0 };
  const zoomOffset = zoomStateVal.target === activeTarget ? zoomStateVal.value : 0;

  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
  });

  const firstProject = projects.find((p) => p.public) ?? projects[0];

  // Natural page scroll tracking for vertical depth & parallax exploration
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dustParticles = useMemo(
    () =>
      Array.from({ length: 44 }, (_, i) => ({
        x: ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1,
        y: ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1,
        r: 1.2 + (i % 3) * 0.85,
        speed: 0.012 + (i % 5) * 0.004,
        phase: i * 0.9,
      })),
    []
  );

  // Real-time animated dust motes & rising coffee steam
  useEffect(() => {
    const canvas = fxCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      if (!stageRef.current) return;
      canvas.width = stageRef.current.clientWidth;
      canvas.height = stageRef.current.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();
    const render = (now: number) => {
      const t = reducedMotion ? 0 : (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // 1. Drifting golden-hour dust motes
      dustParticles.forEach((p) => {
        const px = (p.x + Math.sin(t * 0.35 + p.phase) * 0.016) * w * 0.72 + w * 0.08;
        const py = (((p.y - t * p.speed) % 1 + 1) % 1) * h * 0.85;
        const alpha = 0.22 + 0.28 * Math.sin(t * 1.8 + p.phase);
        ctx.fillStyle = `rgba(255, 232, 185, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Rising steam wisps over the ceramic coffee mug
      for (let i = 0; i < 4; i++) {
        const cycle = (t * 0.32 + i * 0.25) % 1;
        const sx = w * 0.856 + Math.sin(t * 2.1 + i * 1.7) * 5;
        const sy = h * 0.54 - cycle * 36;
        const alpha = Math.sin(cycle * Math.PI) * 0.28;
        ctx.fillStyle = `rgba(255, 246, 235, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2 + cycle * 5.5, 0, Math.PI * 2);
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

  const cam = STATION_CAMERA[activeTarget] ?? STATION_CAMERA.overview;
  const totalZoom = THREE.MathUtils.clamp(cam.zoom + zoomOffset + scrollProgress * 0.08, 1.0, 1.42);
  const px = reducedMotion ? 0 : pointer.x;
  const py = reducedMotion ? 0 : pointer.y;

  // Scroll moves smoothly from upper-room overview toward desk/Coco/rug foreground
  const scrollPanY = (0.5 - scrollProgress) * 4.5;
  const basePanX = cam.panX + dragOffset.x;
  const basePanY = cam.panY + dragOffset.y + scrollPanY;

  const layerTransform = (depth: number) =>
    `scale(${totalZoom}) translate3d(${basePanX * depth - px * depth * 1.6}%, ${
      basePanY * depth - py * depth * 1.2
    }%, 0)`;

  return (
    /* Natural scrollable page container (never locked to overflow-hidden) */
    <div className="relative w-full min-h-[145dvh] bg-[#161221] select-none">
      {!ready && <LoadingScreen onSwitchToClassic={onSwitchToClassic} />}

      {/* Sticky 2.5D Explorable Stage (Horizontally touch-scrollable on mobile) */}
      <div
        ref={stageRef}
        className="sticky top-0 h-dvh w-full overflow-x-auto overflow-y-hidden md:overflow-hidden cursor-grab active:cursor-grabbing"
        onPointerMove={(e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          if (!reducedMotion) setPointer({ x: nx, y: ny });

          if (dragState.current.active) {
            const dx = e.clientX - dragState.current.startX;
            const dy = e.clientY - dragState.current.startY;
            if (Math.hypot(dx, dy) > 6) {
              dragState.current.moved = true;
            }
            const nextX = THREE.MathUtils.clamp(
              dragState.current.baseX + (dx / window.innerWidth) * 16,
              -9,
              9
            );
            const nextY = THREE.MathUtils.clamp(
              dragState.current.baseY + (dy / window.innerHeight) * 14,
              -7,
              7
            );
            setDragStateVal({ target: activeTarget, x: nextX, y: nextY });
          }
        }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          dragState.current = {
            active: true,
            moved: false,
            startX: e.clientX,
            startY: e.clientY,
            baseX: dragOffset.x,
            baseY: dragOffset.y,
          };
        }}
        onPointerUp={() => {
          dragState.current.active = false;
        }}
        onPointerLeave={() => {
          dragState.current.active = false;
        }}
        onWheel={(e) => {
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            setZoomStateVal((z) => {
              const cur = z.target === activeTarget ? z.value : 0;
              return {
                target: activeTarget,
                value: THREE.MathUtils.clamp(cur - e.deltaY * 0.001, -0.05, 0.35),
              };
            });
          }
        }}
      >
        {/* Inner 16:9-proportioned room canvas (touch-scrollable on mobile, full-bleed on desktop) */}
        <div className="relative h-full min-w-[960px] w-full md:min-w-0">
        {/* LAYER 0 (Depth 0.15): Exterior Sunset Sky & Drifting Clouds behind Window */}
        <div
          className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: layerTransform(0.22) }}
        >
          <div
            className="absolute overflow-hidden"
            style={{ left: "3%", top: "4%", width: "40%", height: "50%" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/sky-sunset.jpg"
              alt=""
              className="h-full w-full object-cover scale-110"
            />
          </div>
        </div>

        {/* LAYER 1 (Depth 0.45): Room Shell & Architectural Window Cutout */}
        <div
          className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: layerTransform(0.55) }}
        >
          {/* Room interior with subtle window glass transparency in upper-left panes */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/anime-world/room-interior.jpg"
            alt="Bhoomika's Anime Studio Room"
            className="h-full w-full object-cover"
            onLoad={() => setReady(true)}
          />
          {/* Window Sky Parallax Blend inside the exact glass panes */}
          <div
            className="pointer-events-none absolute overflow-hidden mix-blend-screen"
            style={{
              left: "7.5%",
              top: "8.5%",
              width: "31%",
              height: "39%",
              maskImage: "radial-gradient(ellipse 84% 78% at 50% 50%, black 48%, transparent 95%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 78% at 50% 50%, black 48%, transparent 95%)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/sky-sunset.jpg"
              alt=""
              className="h-full w-full object-cover opacity-40"
              style={{
                transform: reducedMotion
                  ? "scale(1.06)"
                  : `scale(1.14) translate3d(${px * 2.5}%, ${py * 1.6}%, 0)`,
              }}
            />
          </div>
        </div>

        {/* LAYER 2 (Depth 0.65): Independent Animated Curtains, Lamp Glow & Fairy Lights */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: layerTransform(0.72) }}
        >
          {/* Gentle Breeze Curtain Shimmer (Left & Right Curtains) */}
          <div
            className="absolute opacity-25 mix-blend-soft-light"
            style={{
              left: "3%",
              top: "2%",
              width: "9%",
              height: "54%",
              background: "linear-gradient(90deg, rgba(255,235,215,0.45), transparent)",
              animation: reducedMotion ? undefined : "pulse 5s ease-in-out infinite",
            }}
          />
          <div
            className="absolute opacity-25 mix-blend-soft-light"
            style={{
              left: "36%",
              top: "8%",
              width: "8%",
              height: "46%",
              background: "linear-gradient(270deg, rgba(255,235,215,0.45), transparent)",
              animation: reducedMotion ? undefined : "pulse 5.6s ease-in-out infinite",
            }}
          />

          {/* Warm Bedside Lamp Flicker Halo */}
          <div
            className="absolute rounded-full blur-xl"
            style={{
              left: "60%",
              top: "43%",
              width: "8%",
              height: "14%",
              background: "radial-gradient(circle, rgba(255,212,135,0.48) 0%, transparent 72%)",
              animation: reducedMotion ? undefined : "pulse 3.6s ease-in-out infinite",
            }}
          />

          {/* Fairy String Lights Glow */}
          <div
            className="absolute rounded-full blur-md"
            style={{
              left: "47%",
              top: "22%",
              width: "20%",
              height: "11%",
              background: "radial-gradient(circle, rgba(255,226,160,0.24) 0%, transparent 75%)",
              animation: reducedMotion ? undefined : "pulse 4.4s ease-in-out infinite",
            }}
          />

          {/* Golden-Hour Diagonal Sunbeams */}
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background:
                "linear-gradient(122deg, rgba(255,212,155,0.2) 8%, rgba(255,196,148,0.07) 38%, transparent 62%)",
              animation: reducedMotion ? undefined : "pulse 6s ease-in-out infinite",
            }}
          />

          <canvas ref={fxCanvasRef} className="absolute inset-0 h-full w-full" />
        </div>

        {/* LAYER 3 (Depth 0.78): Interactive Physical Furniture & Object Hit Zones */}
        <div
          className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform z-20 pointer-events-none"
          style={{ transform: layerTransform(0.78) }}
        >
          {INTERACTIVE_OBJECTS.map((obj) => {
            const isHovered = hoveredObj === obj.id;
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => {
                  if (dragState.current.moved) return;
                  if (obj.id === "projects") {
                    if (firstProject) onSelectProject(firstProject);
                  } else {
                    onSelectPanel(obj.id);
                  }
                }}
                onMouseEnter={() => setHoveredObj(obj.id)}
                onMouseLeave={() => setHoveredObj(null)}
                style={{
                  left: obj.left,
                  top: obj.top,
                  width: obj.width,
                  height: obj.height,
                  backgroundColor: isHovered ? obj.glowColor : "transparent",
                  boxShadow: isHovered ? `0 0 28px ${obj.glowColor}` : "none",
                }}
                className="pointer-events-auto group absolute rounded-2xl border border-transparent hover:border-white/25 transition-all duration-300 cursor-pointer focus:outline-none"
                aria-label={`Open ${obj.label}`}
              >
                <span
                  className={`pointer-events-none absolute left-1/2 -top-9 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#0F1629]/92 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF3E8] shadow-xl backdrop-blur-md transition-all duration-200 ${
                    isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                  }`}
                >
                  {obj.label} · {obj.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* LAYER 4 (Depth 0.85): Animated Living Companion Coco on Rug & Oak Floor */}
        <div
          className="pointer-events-auto absolute z-10 transition-transform duration-500 ease-out will-change-transform"
          style={{
            left: "26%",
            bottom: "6%",
            width: "44%",
            height: "36%",
            transform: layerTransform(0.85),
          }}
        >
          <Canvas
            shadows="soft"
            dpr={isTablet ? [1, 1.35] : [1, 1.75]}
            camera={{
              position: [0.35, 1.48, 3.4],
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

        {/* LAYER 5 (Depth 1.15): Foreground Depth & Occlusion Framing */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform z-20"
          style={{ transform: layerTransform(1.15) }}
        >
          {/* Subtle swaying foreground plant silhouette bottom-right for 2.5D occlusion */}
          <div
            className="absolute -right-2 -bottom-2 w-[14%] h-[22%] opacity-35"
            style={{
              background:
                "radial-gradient(circle at 80% 85%, rgba(28,44,34,0.65) 0%, transparent 70%)",
              animation: reducedMotion ? undefined : "pulse 6.5s ease-in-out infinite",
            }}
          />
        </div>

        {/* Subtle Vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 62%, rgba(16, 12, 24, 0.36) 100%)",
          }}
        />
        </div>
      </div>
    </div>
  );
}
