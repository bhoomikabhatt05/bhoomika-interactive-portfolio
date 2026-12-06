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
  overview: { zoom: 1.07, panX: 0, panY: 0 },
  about: { zoom: 1.2, panX: 4.5, panY: -1.5 },
  experience: { zoom: 1.24, panX: -6.5, panY: 5.5 },
  skills: { zoom: 1.22, panX: -2.0, panY: 5.0 },
  contact: { zoom: 1.22, panX: -2.0, panY: -1.0 },
  "project:b-easy": { zoom: 1.24, panX: -6.5, panY: -1.5 },
  "project:safeher": { zoom: 1.24, panX: -6.5, panY: -1.5 },
  "project:lumacare": { zoom: 1.24, panX: -6.5, panY: -1.5 },
};

interface PolygonObjectZone {
  id: Exclude<PanelType, null> | "projects";
  label: string;
  points: string;
  fill: string;
}

// Invisible perspective polygon hitboxes mapped to 1376x768 room canvas
const POLYGON_ZONES: PolygonObjectZone[] = [
  {
    id: "about",
    label: "About Me",
    points: "245,420 670,322 854,336 854,448 720,510 385,545 245,540",
    fill: "rgba(255, 240, 224, 0.08)",
  },
  {
    id: "skills",
    label: "Skills",
    points: "642,146 905,118 905,258 642,258",
    fill: "rgba(255, 240, 224, 0.08)",
  },
  {
    id: "contact",
    label: "Contact",
    points: "786,342 904,342 904,588 786,588",
    fill: "rgba(255, 226, 175, 0.14)",
  },
  {
    id: "experience",
    label: "Experience",
    points: "1052,128 1292,104 1292,272 1052,294",
    fill: "rgba(255, 240, 224, 0.08)",
  },
  {
    id: "projects",
    label: "Projects",
    points: "1020,330 1116,336 1116,416 1018,408",
    fill: "transparent",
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

  const cam = STATION_CAMERA[activeTarget] ?? STATION_CAMERA.overview;
  const totalZoom = THREE.MathUtils.clamp(
    cam.zoom + zoomOffset + scrollProgress * 0.07,
    1.07,
    1.42
  );
  const px = reducedMotion ? 0 : pointer.x;
  const py = reducedMotion ? 0 : pointer.y;

  // Dynamic safe pan limits derived from actual overscan so furniture never clips or exposes empty gaps
  const maxSafePanPct = ((totalZoom - 1) / (2 * totalZoom)) * 100 * 0.82;
  const scrollPanY = (0.5 - scrollProgress) * 2.4;
  const clampedPanX = THREE.MathUtils.clamp(cam.panX + dragOffset.x, -maxSafePanPct, maxSafePanPct);
  const clampedPanY = THREE.MathUtils.clamp(
    cam.panY + dragOffset.y + scrollPanY,
    -maxSafePanPct,
    maxSafePanPct
  );

  // Shared camera pan keeps desk, chair, and walls aligned; subtle depth offset adds 2.5D parallax
  const layerTransform = (depthBias: number) =>
    `scale(${totalZoom}) translate3d(${clampedPanX - px * depthBias}%, ${
      clampedPanY - py * depthBias
    }%, 0)`;

  const triggerZone = (id: PolygonObjectZone["id"]) => {
    if (dragState.current.moved) return;
    if (id === "projects") {
      if (firstProject) onSelectProject(firstProject);
    } else {
      onSelectPanel(id);
    }
  };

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
              dragState.current.baseX + (dx / window.innerWidth) * 14,
              -8,
              8
            );
            const nextY = THREE.MathUtils.clamp(
              dragState.current.baseY + (dy / window.innerHeight) * 12,
              -6,
              6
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
                value: THREE.MathUtils.clamp(cur - e.deltaY * 0.001, 0, 0.32),
              };
            });
          }
        }}
      >
        <div className="relative h-full min-w-[960px] w-full md:min-w-0">
          {/* LAYER 1: Base Room Shell, Sunset Window, Floor, Bed & Desk */}
          <div
            className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: layerTransform(0.35) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/room-base.png"
              alt="Bhoomika's Anime Studio Room"
              className="h-full w-full object-cover"
              onLoad={() => setReady(true)}
            />
          </div>

          {/* LAYER 2: Independent Wall Objects (Bookshelf & Corkboard) */}
          <div
            className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: layerTransform(0.5) }}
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

          {/* LAYER 3: Window-Clipped Outdoor Breeze + Cup-Anchored Coffee Steam + Interactive Hitboxes */}
          <div
            className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform z-30"
            style={{ transform: layerTransform(0.35) }}
          >
            <svg
              viewBox="0 0 1376 768"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none h-full w-full"
            >
              <defs>
                {/* Clip outdoor animations strictly to the glass panes behind the window frame */}
                <clipPath id="window-glass-clip">
                  <polygon points="122,74 334,94 334,356 122,374" />
                  <polygon points="370,96 524,110 524,346 370,358" />
                </clipPath>
              </defs>

              {/* Outdoor Scenery Breeze (strictly behind window frame) */}
              <g clipPath="url(#window-glass-clip)" className="pointer-events-none">
                {/* Slow drifting warm sunset cloud wisps */}
                <g className={reducedMotion ? "" : "animate-cloud-drift"}>
                  <ellipse
                    cx="235"
                    cy="158"
                    rx="72"
                    ry="14"
                    fill="rgba(255, 224, 198, 0.22)"
                  />
                  <ellipse
                    cx="438"
                    cy="178"
                    rx="58"
                    ry="11"
                    fill="rgba(255, 208, 188, 0.2)"
                  />
                </g>

                {/* Softly swaying outer tree-leaf clusters */}
                <g className={reducedMotion ? "" : "animate-leaf-sway"}>
                  <ellipse
                    cx="228"
                    cy="292"
                    rx="28"
                    ry="14"
                    fill="rgba(164, 152, 118, 0.24)"
                  />
                  <ellipse
                    cx="442"
                    cy="274"
                    rx="24"
                    ry="12"
                    fill="rgba(164, 152, 118, 0.22)"
                  />
                </g>

                {/* Tiny golden-hour outdoor drifting pollen/leaf motes */}
                {!reducedMotion &&
                  [
                    { cx: 185, cy: 235, delay: "0s" },
                    { cx: 280, cy: 205, delay: "-2.4s" },
                    { cx: 410, cy: 240, delay: "-4.8s" },
                  ].map((mote, i) => (
                    <circle
                      key={i}
                      cx={mote.cx}
                      cy={mote.cy}
                      r="2.1"
                      fill="rgba(255, 236, 196, 0.72)"
                      className="animate-outdoor-mote"
                      style={{ animationDelay: mote.delay }}
                    />
                  ))}
              </g>

              {/* Delicate Coffee Cup Steam anchored directly to mug rim (1178, 416) */}
              {!reducedMotion && (
                <g transform="translate(1178, 416)" className="pointer-events-none">
                  <path
                    d="M -3 0 C -6 -10, 4 -18, -1 -28"
                    fill="none"
                    stroke="rgba(255, 246, 236, 0.62)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="animate-steam-1"
                  />
                  <path
                    d="M 2 2 C 6 -9, -4 -19, 3 -31"
                    fill="none"
                    stroke="rgba(255, 246, 236, 0.5)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="animate-steam-2"
                  />
                  <path
                    d="M 0 1 C -4 -12, 5 -22, 0 -34"
                    fill="none"
                    stroke="rgba(255, 246, 236, 0.42)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="animate-steam-3"
                  />
                </g>
              )}

              {/* Subtle Natural Screen Illumination on MacBook & Studio Display */}
              <polygon
                points="1026,334 1112,340 1106,414 1020,404"
                fill={hoveredObj === "projects" ? "rgba(255, 228, 190, 0.24)" : "transparent"}
                className="pointer-events-none transition-all duration-300"
              />
              <polygon
                data-interactive="true"
                role="button"
                tabIndex={0}
                aria-label="Open Projects Monitor"
                points="1144,274 1298,280 1294,398 1140,384"
                fill={hoveredObj === "projects" ? "rgba(255, 228, 190, 0.18)" : "transparent"}
                className="pointer-events-auto cursor-pointer transition-all duration-300 focus:outline-none"
                onClick={() => triggerZone("projects")}
                onMouseEnter={() => setHoveredObj("projects")}
                onMouseLeave={() => setHoveredObj(null)}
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
                    stroke="transparent"
                    className="pointer-events-auto cursor-pointer transition-all duration-200 focus:outline-none"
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
          </div>

          {/* LAYER 4: Independent Gently Swaying Curtains (Rods & Rings Fixed) */}
          <div
            className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform z-10"
            style={{ transform: layerTransform(0.55) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/curtain-left.png"
              alt=""
              className={`absolute inset-0 h-full w-full object-cover ${
                reducedMotion ? "" : "animate-curtain-left"
              }`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/anime-world/layers/curtain-right.png"
              alt=""
              className={`absolute inset-0 h-full w-full object-cover ${
                reducedMotion ? "" : "animate-curtain-right"
              }`}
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
          </div>

          {/* LAYER 5: Animated Living Companion Coco on Rug & Oak Floor */}
          <div
            data-interactive="true"
            className="pointer-events-auto absolute z-[25] transition-transform duration-500 ease-out will-change-transform"
            style={{
              left: "25%",
              bottom: "4%",
              width: "46%",
              height: "35%",
              transform: layerTransform(0.65),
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

          {/* LAYER 6: Foreground Occlusion Layers (Aligned with Camera Pan so Chair Never Detaches) */}
          <div
            className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform z-20"
            style={{ transform: layerTransform(0.75) }}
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
