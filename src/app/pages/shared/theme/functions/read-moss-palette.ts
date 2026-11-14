import { TECTRA_STYLES, TectraStyleName } from '@tectra-ng/themes';
import { PRIMARY_ORDER, SURFACE_PALETTES, TectraSurface } from '@tectra-ng/tokens';
import { MossStoredPalette } from '../types/moss-stored-palette.interface';

export function readMossPalette(raw: string | null): MossStoredPalette {
  const parsed = parsePalette(raw);
  if (!parsed) {
    return {};
  }
  return {
    style: pick(parsed['style'], Object.keys(TECTRA_STYLES) as TectraStyleName[]),
    primary: pick(parsed['primary'], PRIMARY_ORDER),
    surface: pick(parsed['surface'], Object.keys(SURFACE_PALETTES) as TectraSurface[]),
    ripple: typeof parsed['ripple'] === 'boolean' ? parsed['ripple'] : undefined,
  };
}

function parsePalette(raw: string | null): Record<string, unknown> | null {
  if (!raw) {
    return null;
  }
  try {
    const value: unknown = JSON.parse(raw);
    return value && typeof value === 'object' ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function pick<T extends string>(value: unknown, allowed: readonly T[]): T | undefined {
  return allowed.find((item) => item === value);
}
