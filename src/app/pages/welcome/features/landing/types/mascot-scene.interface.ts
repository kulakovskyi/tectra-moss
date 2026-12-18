export interface MascotSceneColors {
  body: string;
  bodyShade: string;
  glow: string;
  mossTop: string;
  mossMid: string;
  mossSide: string;
  eye: string;
  pupil: string;
}

export interface MascotSceneOptions {
  canvas: HTMLCanvasElement;
  colors: MascotSceneColors;
  reducedMotion: boolean;
}

export interface MascotScene {
  resize(width: number, height: number): void;
  setPointer(x: number, y: number): void;
  setActive(active: boolean): void;
  setColors(colors: MascotSceneColors): void;
  celebrate(): void;
  dispose(): void;
}

export type MascotVoxel = readonly [number, number, number];

export interface MascotPixel {
  x: number;
  y: number;
}
