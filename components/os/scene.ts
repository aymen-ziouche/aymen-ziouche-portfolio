// Positions inside each wallpaper, as fractions of the image (measured on the Gemini art).
export type Scene = {
  ar: number; // width / height
  light: { x: number; y: number }; // sun or moon
  sea: number; // where the sea starts (y)
  glint: [number, number]; // x range of the light's reflection on the sea
  depth: { left: number; top: number; width: number }; // basilica cutout box, in %
};

export const scenes: Record<"day-wide" | "night-wide" | "day-tall" | "night-tall", Scene> = {
  "day-wide": {
    ar: 2560 / 1429,
    light: { x: 0.7, y: 0.63 },
    sea: 0.72,
    glint: [0.6, 0.82],
    depth: { left: 5.523, top: 28.385, width: 19.513 },
  },
  "night-wide": {
    ar: 2560 / 1429,
    light: { x: 0.69, y: 0.45 },
    sea: 0.7,
    glint: [0.6, 0.8],
    depth: { left: 5.523, top: 28.385, width: 19.513 },
  },
  "day-tall": {
    ar: 1200 / 2150,
    light: { x: 0.78, y: 0.7 },
    sea: 0.8,
    glint: [0.62, 0.95],
    depth: { left: 9.505, top: 55.196, width: 30.208 },
  },
  "night-tall": {
    ar: 1200 / 2150,
    light: { x: 0.78, y: 0.7 },
    sea: 0.8,
    glint: [0.62, 0.95],
    depth: { left: 9.31, top: 55.778, width: 30.599 },
  },
};
