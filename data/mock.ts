/** Benchmark mock config — no backend; tune visuals locally */
export const TANK = {
  width: 4.2,
  height: 2.6,
  depth: 2.2,
} as const;

export const SCUM_SECONDS_TO_FULL = 10;
export const SCUM_CLEAR_RATE = 2.5;
export const BLUE_FISH_WIGGLE_SEC = 3;

export const COLORS = {
  primary1: "#3EC6B6",
  primary2: "#8B6DFF",
  accent1: "#FF8A65",
  accent2: "#5DA9FF",
  accent3: "#4CD3A1",
  bg: "#F7F9FB",
  surface: "#FFFFFF",
  text: "#1F2933",
  waterDeep: "#1a4d5c",
  waterShallow: "#5DA9FF",
  sand: "#c4a574",
  scum: "#2d5a1e",
  blueFish: "#0d2d4a",
  fishYellow: "#f5d547",
  clownOrange: "#ff6b35",
  clownWhite: "#f5f5f0",
} as const;
