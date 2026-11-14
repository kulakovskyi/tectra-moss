import { TECTRA_STYLES, TectraPreset, createTectraPreset, definePreset } from '@tectra-ng/themes';
import { MOSS_PRESET_OVERRIDES } from '../data/moss-preset-overrides.data';
import { MossThemeChoice } from '../types/moss-theme-choice.interface';

export function createMossPreset(choice: MossThemeChoice): TectraPreset {
  return definePreset(
    createTectraPreset({
      style: TECTRA_STYLES[choice.style],
      primary: choice.primary,
      surface: choice.surface,
    }),
    MOSS_PRESET_OVERRIDES,
  );
}
