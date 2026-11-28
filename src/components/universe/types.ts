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
    position: [0, 2.9, 8.4],
    target: [0, 1.0, -0.3],
  },
  about: {
    position: [-1.1, 1.85, 2.3],
    target: [-2.1, 1.05, -0.4],
  },
  experience: {
    position: [-1.4, 2.1, 3.6],
    target: [-2.8, 1.25, 0.85],
  },
  skills: {
    position: [1.4, 2.1, 3.6],
    target: [2.8, 1.25, 0.85],
  },
  contact: {
    position: [0, 1.85, 4.2],
    target: [0, 1.0, 1.65],
  },
  "project:b-easy": {
    position: [0.3, 2.0, 2.5],
    target: [1.05, 1.45, -0.85],
  },
  "project:safeher": {
    position: [1.6, 2.1, 2.6],
    target: [2.35, 1.5, -0.35],
  },
};
