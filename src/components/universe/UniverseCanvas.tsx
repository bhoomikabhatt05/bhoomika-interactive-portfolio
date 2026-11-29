"use client";

import AnimeWorldStage from "./AnimeWorldStage";
import { PanelType, UniverseTarget } from "./types";
import { ProjectData } from "@/data/projects";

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

export default function UniverseCanvas(props: UniverseCanvasProps) {
  return <AnimeWorldStage {...props} />;
}
