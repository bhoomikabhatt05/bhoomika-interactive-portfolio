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
    position: [0, 1.85, 4.0],
    target: [0, 1.38, -1.6],
  },
  about: {
    position: [1.35, 1.65, 1.65],
    target: [2.45, 1.15, -0.2],
  },
  experience: {
    position: [-1.45, 1.75, 1.65],
    target: [-2.05, 1.2, -0.35],
  },
  skills: {
    position: [1.45, 1.75, 1.65],
    target: [2.05, 1.2, -0.35],
  },
  contact: {
    position: [0.85, 1.75, 1.55],
    target: [1.05, 1.15, -0.35],
  },
  "project:b-easy": {
    position: [-0.35, 1.9, 1.0],
    target: [-0.45, 2.05, -2.0],
  },
  "project:safeher": {
    position: [0.5, 1.9, 1.0],
    target: [0.55, 2.15, -2.0],
  },
  "project:lumacare": {
    position: [1.35, 1.9, 1.0],
    target: [1.55, 1.95, -2.0],
  },
};
