export type PanelType =
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "contact"
  | null;

export type UniverseTarget =
  | "overview"
  | "about"
  | "experience"
  | "skills"
  | "contact"
  | "project:b-easy"
  | "project:safeher"
  | "project:lumacare";

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: Record<UniverseTarget, CameraPreset> = {
  overview: {
    position: [-0.15, 1.72, 3.5],
    target: [0.0, 1.62, -1.6],
  },
  about: {
    position: [0.75, 1.42, -0.35],
    target: [2.45, 1.18, -0.55],
  },
  experience: {
    position: [0.85, 1.95, -0.45],
    target: [2.45, 1.95, -0.55],
  },
  skills: {
    position: [0.85, 1.95, -0.45],
    target: [2.45, 1.95, -0.55],
  },
  contact: {
    position: [-0.15, 1.72, 3.5],
    target: [0.0, 1.62, -1.6],
  },
  "project:b-easy": {
    position: [0.9, 1.4, -0.6],
    target: [2.5, 1.16, -1.15],
  },
  "project:safeher": {
    position: [0.9, 1.4, -0.6],
    target: [2.5, 1.16, -1.15],
  },
  "project:lumacare": {
    position: [0.9, 1.4, -0.6],
    target: [2.5, 1.16, -1.15],
  },
};
