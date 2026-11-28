"use client";

import React, { Component, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ProjectData } from "@/data/projects";
import * as THREE from "three";
import SpaceEnvironment from "./SpaceEnvironment";
import MainRoom from "./MainRoom";
import BedroomArea from "./BedroomArea";
import Workstation from "./Workstation";
import CocoDog from "./CocoDog";
import InteractionManager from "./InteractionManager";
import PostProcessing from "./PostProcessing";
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

  const firstProject = projects.find((p) => p.public) ?? projects[0];

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#070814]">
      {!ready && <LoadingScreen onSwitchToClassic={onSwitchToClassic} />}

      <CanvasErrorBoundary onError={onWebGLUnavailable}>
        <Suspense fallback={null}>
          <Canvas
            shadows="soft"
            dpr={isTablet ? [1, 1.35] : [1, 1.75]}
            camera={{
              position: isTablet ? [3.35, 2.45, 3.4] : [3.2, 2.35, 3.25],
              fov: isTablet ? 46 : 38,
              near: 0.1,
              far: 60,
            }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              alpha: false,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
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
            <MainRoom reducedMotion={reducedMotion} />
            <BedroomArea onSelectPanel={onSelectPanel} reducedMotion={reducedMotion} />
            <CocoDog reducedMotion={reducedMotion} />
            <Workstation
              onSelectPanel={onSelectPanel}
              onOpenProjects={() => {
                if (firstProject) onSelectProject(firstProject);
              }}
              reducedMotion={reducedMotion}
            />
            <InteractionManager
              activeTarget={activeTarget}
              reducedMotion={reducedMotion}
            />
            <PostProcessing reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
