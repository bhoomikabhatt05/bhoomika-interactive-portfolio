"use client";

import { useEffect, useRef, useState } from "react";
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

interface PolygonObjectZone {
  id: Exclude<PanelType, null> | "projects";
  label: string;
  subtitle: string;
  points: string;
  tooltipX: string;
  tooltipY: string;
  stroke: string;
  fill: string;
}

// Exact perspective polygon coordinates mapped to 1376x768 room canvas
const POLYGON_ZONES: PolygonObjectZone[] = [
  {
    id: "about",
    label: "About Me",
    subtitle: "Bed & Reading Nook",
    points: "245,420 670,322 854,336 854,448 744,520 406,636 245,550",
    tooltipX: "40%",
    tooltipY: "42%",
    stroke: "rgba(240, 166, 202, 0.78)",
    fill: "rgba(240, 166, 202, 0.14)",
  },
  {
    id: "skills",
    label: "Skills",
    subtitle: "Bookshelf & Collectibles",
    points: "642,146 905,118 905,258 642,258",
    tooltipX: "56%",
    tooltipY: "11%",
    stroke: "rgba(184, 169, 232, 0.82)",
    fill: "rgba(184, 169, 232, 0.16)",
  },
  {
    id: "contact",
    label: "Contact",
    subtitle: "Bedside Lamp & Nightstand",
    points: "786,342 904,342 904,588 786,588",
    tooltipX: "61%",
    tooltipY: "40%",
    stroke: "rgba(253, 186, 116, 0.82)",
    fill: "rgba(253, 186, 116, 0.16)",
  },
  {
    id: "experience",
    label: "Experience",
    subtitle: "Polaroid Corkboard",
    points: "1052,128 1292,104 1292,272 1052,294",
    tooltipX: "84%",
    tooltipY: "10%",
    stroke: "rgba(253, 186, 116, 0.82)",
    fill: "rgba(253, 186, 116, 0.16)",
  },
  {
    id: "projects",
    label: "Projects",
    subtitle: "MacBook & Studio Display",
    points: "996,268 1308,274 1308,438 996,422",
    tooltipX: "83%",
    tooltipY: "31%",
    stroke: "rgba(240, 166, 202, 0.85)",
    fill: "rgba(240, 166, 202, 0.15)",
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
  const [mobileSwiped, setMobileSwiped] = useState(false);
  const [dragStateVal, setDragStateVal] = useState<{
    target: UniverseTarget;
    x: number;
    y: number;
  }>({
    target: activeTarget,
    x: 0,
    y: 0,
  });
  const [zoomStateVal, setZoomStateVal] = useState<{
    target: UniverseTarget;
    value: number;
  }>({
    target: activeTarget,
    value: 0,
  });
  const [hoveredObj, setHoveredObj] = useState<string | null>(null);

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
  const dragOffset =
    dragStateVal.target === activeTarget
      ? { x: dragStateVal.x, y: dragStateVal.y }
      : { x: 0, y: 0 };
  const zoomOffset = zoomStateVal.target === activeTarget ? zoomStateVal.value : 0;

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Subtle rising steam wisps ONLY over the coffee mug (kept minimal & purposeful)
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

      for (let i = 0; i < 4; i++) {
        const cycle = (t * 0.3 + i * 0.25) % 1;
        const sx = w * 0.858 + Math.sin(t * 2.0 + i * 1.6) * 4.5;
        const sy = h * 0.54 - cycle * 32;
        const alpha = Math.sin(cycle * Math.PI) * 0.25;
        ctx.fillStyle = `rgba(255, 246, 235, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 3 + cycle * 5, 0, Math.PI * 2);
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
  }, [reducedMotion]);

  const cam = STATION_CAMERA[activeTarget] ?? STATION_CAMERA.overview;
  const totalZoom = THREE.MathUtils.clamp(
    cam.zoom + zoomOffset + scrollProgress * 0.08,
    1.0,
    1.42
  );
  const px = reducedMotion ? 0 : pointer.x;
  const py = reducedMotion ? 0 : pointer.y;

  const scrollPanY = (0.5 - scrollProgress) * 4.5;
  const basePanX = cam.panX + dragOffset.x;
  const basePanY = cam.panY + dragOffset.y + scrollPanY;

  const layerTransform = (depth: number) =>
    `scale(${totalZoom}) translate3d(${basePanX * depth - px * depth * 1.8}%, ${
      basePanY * depth - py * depth * 1.3
    }%, 0)`;

  const triggerZone = (id: PolygonObjectZone["id"]) => {
    if (dragState.current.moved) return;
    if (id === "projects") {
      if (firstProject) onSelectProject(firstProject);
    } else {
      onSelectPanel(id);
    }
  };

  const activeZone = POLYGON_ZONES.find((z) => z.id === hoveredObj) ?? null;

  return (
    <div className="relative w-full min-h-[145dvh] bg-[#161221] select-none">
      {!ready && <LoadingScreen onSwitchToClassic={onSwitchToClassic} />}

      {/* Mobile Swipe Discoverability Indicator */}
      {!mobileSwiped && (
        <div className="pointer-events-none fixed top-16 left-1/2 -translate-x-1/2 z-30 md:hidden transition-opacity duration-300">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0F1629]/85 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF3E8] backdrop-blur-md shadow-lg">
            ← Swipe to explore room →
          </span>
        </div>
      )}

      {/* Sticky 2.5D Explorable Stage */}
      <div
        ref={stageRef}
        data-room-scroller="true"
        onScroll={(e) => {
          if (e.currentTarget.scrollLeft > 18 && !mobileSwiped) {
            setMobileSwiped(true);
          }
        }}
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
          dragState.current.moved = false;
          if ((e.target as HTMLElement).closest("[data-interactive='true']")) return;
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
          setTimeout(() => {
            dragState.current.moved = false;
          }, 0);
        }}
        onPointerLeave={() => {
          dragState.current.active = false;
          dragState.current.moved = false;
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
        <div className="relative h-full min-w-[960px] w-full md:min-w-0">
          {/* LAYER 0 (Depth 0.16): Exterior Sunset Sky behind the Window Cutout */}
          <div
            className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: layerTransform(0.16) }}
          >
            <div
              className="absolute overflow-hidden"
              style={{ left: "0%", top: "0%", width: "52%", height: "58%" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/anime-world/sky-sunset.jpg"
                alt=""
                className="h-full w-full object-cover scale-110"
              />
            </div>
          </div>

          {/* LAYER 1 (Depth 0.48): Room Shell, Floor, Bed & Desk (Window Sky Keyed Transparent) */}
          <div
            className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: layerTransform(0.48) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/room-base.png"
              alt="Bhoomika's Anime Studio Room"
              className="h-full w-full object-cover"
              onLoad={() => setReady(true)}
            />
          </div>

          {/* LAYER 2 (Depth 0.54): Independent Wall Objects (Bookshelf & Corkboard) */}
          <div
            className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: layerTransform(0.54) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/bookshelf.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-all duration-300"
              style={{
                filter:
                  hoveredObj === "skills"
                    ? "drop-shadow(0 0 12px rgba(184,169,232,0.75)) brightness(1.08)"
                    : "none",
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/corkboard.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-all duration-300"
              style={{
                filter:
                  hoveredObj === "experience"
                    ? "drop-shadow(0 0 12px rgba(253,186,116,0.75)) brightness(1.08)"
                    : "none",
              }}
            />
          </div>

          {/* LAYER 3 (Depth 0.62): Independent Gently Swaying Curtains & Lamp/Steam FX */}
          <div
            className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: layerTransform(0.62) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/curtain-left.png"
              alt=""
              className={`absolute inset-0 h-full w-full object-cover ${
                reducedMotion ? "" : "animate-curtain-sway"
              }`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/curtain-right.png"
              alt=""
              className={`absolute inset-0 h-full w-full object-cover ${
                reducedMotion ? "" : "animate-curtain-sway"
              }`}
              style={{ animationDelay: "-2.4s" }}
            />

            {/* Subtle Warm Bedside Lamp Glow */}
            <div
              className="absolute rounded-full blur-xl"
              style={{
                left: "60.5%",
                top: "44%",
                width: "7%",
                height: "12%",
                background:
                  "radial-gradient(circle, rgba(255,212,135,0.42) 0%, transparent 72%)",
                animation: reducedMotion ? undefined : "pulse 4.2s ease-in-out infinite",
              }}
            />

            <canvas ref={fxCanvasRef} className="absolute inset-0 h-full w-full" />
          </div>

          {/* LAYER 4 & 5 (Depth 0.72): Exact Object-Shaped SVG Polygon Hitboxes + Aligned Interactive Screens */}
          <div
            className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform z-20"
            style={{ transform: layerTransform(0.72) }}
          >
            <svg
              viewBox="0 0 1376 768"
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full"
            >
              {/* Functional Interactive MacBook & Studio Display Screens (pixel-locked to 1376x768) */}
              <polygon
                points="1026,334 1112,340 1106,414 1020,404"
                fill={hoveredObj === "projects" ? "rgba(240, 166, 202, 0.25)" : "rgba(255, 255, 255, 0.03)"}
                stroke={hoveredObj === "projects" ? "rgba(240, 166, 202, 0.85)" : "transparent"}
                strokeWidth={2}
                className="pointer-events-none transition-all duration-200"
              />
              <polygon
                points="1144,274 1298,280 1294,398 1140,384"
                fill={hoveredObj === "projects" ? "rgba(253, 186, 116, 0.22)" : "rgba(255, 255, 255, 0.03)"}
                stroke={hoveredObj === "projects" ? "rgba(253, 186, 116, 0.85)" : "transparent"}
                strokeWidth={2}
                className="pointer-events-none transition-all duration-200"
              />

              {POLYGON_ZONES.map((zone) => {
                const isHovered = hoveredObj === zone.id;
                return (
                  <polygon
                    key={zone.id}
                    data-interactive="true"
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${zone.label}`}
                    points={zone.points}
                    fill={isHovered ? zone.fill : "transparent"}
                    stroke={isHovered ? zone.stroke : "transparent"}
                    strokeWidth={3}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-all duration-200 focus:outline-none"
                    onClick={() => triggerZone(zone.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        triggerZone(zone.id);
                      }
                    }}
                    onMouseEnter={() => setHoveredObj(zone.id)}
                    onMouseLeave={() => setHoveredObj(null)}
                  />
                );
              })}
            </svg>

            {activeZone && (
              <div
                className="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#0F1629]/92 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF3E8] shadow-xl backdrop-blur-md"
                style={{ left: activeZone.tooltipX, top: activeZone.tooltipY }}
              >
                {activeZone.label} · {activeZone.subtitle}
              </div>
            )}
          </div>

          {/* LAYER 6 (Depth 0.78): Animated Living Companion Coco on Rug & Oak Floor */}
          <div
            className="pointer-events-auto absolute z-10 transition-transform duration-500 ease-out will-change-transform"
            style={{
              left: "26%",
              bottom: "6%",
              width: "44%",
              height: "36%",
              transform: layerTransform(0.78),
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

          {/* LAYER 7 (Depth 0.94): Independent Foreground Occlusion Layers (Chair, Left Dresser & Plant) */}
          <div
            className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform z-20"
            style={{ transform: layerTransform(0.94) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/foreground-left.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/foreground-chair.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/foreground-plant-right.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Subtle Vignette */}
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 64%, rgba(16, 12, 24, 0.34) 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
