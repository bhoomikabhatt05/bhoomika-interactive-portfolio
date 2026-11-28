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
  | "project:safeher";

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: Record<UniverseTarget, CameraPreset> = {
  overview: {
    position: [0, 2.05, 4.35],
    target: [0, 1.35, -1.6],
  },
  about: {
    position: [-0.85, 1.85, 2.15],
    target: [-1.15, 1.4, -0.5],
  },
  experience: {
    position: [-1.5, 2.0, 2.5],
    target: [-2.7, 1.35, -0.6],
  },
  skills: {
    position: [1.5, 2.0, 2.5],
    target: [2.7, 1.35, -0.6],
  },
  contact: {
    position: [0.85, 1.85, 2.25],
    target: [1.05, 1.15, -0.35],
  },
  "project:b-easy": {
    position: [0.3, 2.05, 1.5],
    target: [0.6, 2.1, -2.1],
  },
  "project:safeher": {
    position: [1.3, 2.0, 1.5],
    target: [1.75, 1.9, -2.0],
  },
};
