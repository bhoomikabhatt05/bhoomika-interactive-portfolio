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
    position: [0, 2.35, 7.2],
    target: [0, 0.85, -0.5],
  },
  about: {
    position: [-1.1, 1.85, 2.2],
    target: [-2.4, 1.05, -0.8],
  },
  experience: {
    position: [-1.4, 2.0, 3.6],
    target: [-3.3, 1.2, 1.1],
  },
  skills: {
    position: [1.4, 2.0, 3.6],
    target: [3.3, 1.2, 1.1],
  },
  contact: {
    position: [0, 1.75, 4.1],
    target: [0, 0.95, 1.6],
  },
  "project:b-easy": {
    position: [0.4, 1.9, 2.4],
    target: [1.65, 1.35, -0.85],
  },
  "project:safeher": {
    position: [1.6, 2.05, 2.8],
    target: [2.75, 1.45, -0.35],
  },
  "project:lumacare": {
    position: [-0.2, 2.0, 2.6],
    target: [0.55, 1.4, -1.25],
  },
};
