import { createTectraPreset, definePreset } from '@tectra-ng/themes';
import { MOSS_PRESET_OVERRIDES } from './moss-preset-overrides.data';
import { MOSS_DEFAULT_THEME } from './moss-theme.data';

export const MOSS_PRESET = definePreset(
  createTectraPreset(MOSS_DEFAULT_THEME),
  MOSS_PRESET_OVERRIDES,
);
