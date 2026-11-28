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
    position: [3.35, 2.2, 3.65],
    target: [-0.65, 1.35, -0.85],
  },
  about: {
    position: [-0.55, 1.55, 2.55],
    target: [-2.45, 0.95, 2.15],
  },
  experience: {
    position: [0.45, 2.0, -2.0],
    target: [0.45, 2.0, -4.35],
  },
  skills: {
    position: [2.0, 2.0, -0.65],
    target: [4.35, 2.0, -0.65],
  },
  contact: {
    position: [1.85, 1.45, -1.25],
    target: [3.35, 0.9, -1.85],
  },
  "project:b-easy": {
    position: [1.85, 1.55, -1.5],
    target: [2.35, 1.18, -3.7],
  },
  "project:safeher": {
    position: [1.85, 1.55, -1.5],
    target: [2.35, 1.18, -3.7],
  },
  "project:lumacare": {
    position: [1.85, 1.55, -1.5],
    target: [2.35, 1.18, -3.7],
  },
};
