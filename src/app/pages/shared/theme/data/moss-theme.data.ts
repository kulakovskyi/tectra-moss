import { TECTRA_STYLES, TectraPresetSource, TectraStyle } from '@tectra-ng/themes';

export const MOSS_THEME_STORAGE_KEY = 'moss.appearance';

export const MOSS_DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

export const MOSS_DEFAULT_THEME: TectraPresetSource = {
  style: TECTRA_STYLES.soft,
  primary: 'emerald',
  surface: 'ink',
};

export const MOSS_DEFAULT_RIPPLE = true;

export const MOSS_STYLES: TectraStyle[] = [
  TECTRA_STYLES.soft,
  TECTRA_STYLES.tectra,
  TECTRA_STYLES.edge,
  TECTRA_STYLES.paper,
];
