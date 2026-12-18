export const MASCOT_SCENE_ISLAND_RADIUS = 8.5;

export const MASCOT_SCENE_BLINK_EVERY_S = 3.6;

export const MASCOT_SCENE_BLINK_S = 0.14;

export const MASCOT_SCENE_WAVE_EVERY_S = 7;

export const MASCOT_SCENE_WAVE_S = 1.8;

export const MASCOT_SCENE_CELEBRATE_S = 1.2;

export const MASCOT_SCENE_MAX_PIXEL_RATIO = 2;

export const MASCOT_SCENE_PLANTS: readonly (readonly [number, number, number])[] = [
  [-6, -2, 2],
  [-7, 1, 1],
  [6, -3, 3],
  [7, 0, 1],
  [-4, -5, 1],
  [3, -6, 2],
  [-2, -6, 1],
  [5, -5, 1],
];

export const MASCOT_SCENE_COLOR_TOKENS: Readonly<Record<string, string>> = {
  body: '--tx-primary-500',
  bodyShade: '--tx-primary-700',
  glow: '--tx-primary-300',
  mossTop: '--tx-green-500',
  mossMid: '--tx-green-400',
  mossSide: '--tx-surface-400',
  eye: '--tx-surface-0',
  pupil: '--tx-surface-950',
};
