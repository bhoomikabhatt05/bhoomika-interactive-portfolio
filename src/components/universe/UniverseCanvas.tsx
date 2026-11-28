"use client";

import React, { Component, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ProjectData } from "@/data/projects";
import SpaceEnvironment from "./SpaceEnvironment";
import MainRoom from "./MainRoom";
import Workstation from "./Workstation";
import ProjectObjects from "./ProjectObjects";
import NavigationConsole from "./NavigationConsole";
import InteractionManager from "./InteractionManager";
import LoadingScreen from "./LoadingScreen";
import { PanelType, UniverseTarget } from "./types";

interface UniverseCanvasProps {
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

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function UniverseCanvas({
  projects,
  activeTarget,
  selectedProjectId,
  reducedMotion,
  isTablet,
  onSelectPanel,
  onSelectProject,
  onSwitchToClassic,
  onWebGLUnavailable,
}: UniverseCanvasProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (!gl) {
        onWebGLUnavailable();
      }
    } catch {
      onWebGLUnavailable();
    }
  }, [onWebGLUnavailable]);

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-gradient-to-b from-[#BAE6FD] via-[#E0F2FE] to-[#FEF3C7]">
      {!ready && <LoadingScreen onSwitchToClassic={onSwitchToClassic} />}

      <CanvasErrorBoundary onError={onWebGLUnavailable}>
        <Suspense fallback={null}>
          <Canvas
            dpr={isTablet ? [1, 1.35] : [1, 1.75]}
            camera={{
              position: isTablet ? [0, 3.0, 10.6] : [0, 2.9, 8.4],
              fov: isTablet ? 58 : 46,
              near: 0.1,
              far: 80,
            }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              alpha: true,
            }}
            onCreated={({ gl }) => {
              setReady(true);
              gl.domElement.addEventListener("webglcontextlost", (e) => {
                e.preventDefault();
                onWebGLUnavailable();
              });
            }}
          >
            <SpaceEnvironment
              reducedMotion={reducedMotion}
              isTablet={isTablet}
            />
            <MainRoom />
            <Workstation
              onSelectAbout={() => onSelectPanel("about")}
              reducedMotion={reducedMotion}
            />
            <ProjectObjects
              projects={projects}
              selectedProjectId={selectedProjectId}
              onSelectProject={onSelectProject}
              reducedMotion={reducedMotion}
            />
            <NavigationConsole
              onSelectPanel={onSelectPanel}
              reducedMotion={reducedMotion}
            />
            <InteractionManager
              activeTarget={activeTarget}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
