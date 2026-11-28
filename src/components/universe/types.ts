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
    position: [3.2, 2.35, 3.25],
    target: [-0.25, 1.05, -0.45],
  },
  about: {
    position: [-0.2, 1.4, 2.1],
    target: [-1.85, 0.8, 1.85],
  },
  experience: {
    position: [0.1, 1.85, -1.15],
    target: [0.1, 1.85, -2.85],
  },
  skills: {
    position: [1.35, 1.75, -0.55],
    target: [3.14, 1.75, -0.55],
  },
  contact: {
    position: [1.25, 1.25, 0.85],
    target: [2.75, 0.7, 0.85],
  },
  "project:b-easy": {
    position: [1.55, 1.38, -0.95],
    target: [1.75, 1.0, -2.35],
  },
  "project:safeher": {
    position: [1.55, 1.38, -0.95],
    target: [1.75, 1.0, -2.35],
  },
  "project:lumacare": {
    position: [1.55, 1.38, -0.95],
    target: [1.75, 1.0, -2.35],
  },
};
