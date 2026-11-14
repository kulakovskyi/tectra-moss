import { TectraStyleName } from '@tectra-ng/themes';
import { MossThemeChoice } from '../types/moss-theme-choice.interface';

export const MOSS_THEME_STORAGE_KEY = 'moss.theme';

export const MOSS_PALETTE_STORAGE_KEY = 'moss.palette';

export const MOSS_DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

export const MOSS_DEFAULT_THEME: MossThemeChoice = {
  style: 'soft',
  primary: 'emerald',
  surface: 'ink',
};

export const MOSS_DEFAULT_RIPPLE = true;

export const MOSS_STYLES: readonly TectraStyleName[] = ['soft', 'tectra', 'edge', 'paper'];
