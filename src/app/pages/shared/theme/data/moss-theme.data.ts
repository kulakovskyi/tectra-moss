import { TectraPresetSource, TectraStyle } from '@tectra-ng/themes';
import { MOSS_CLASSIC_STYLE, MOSS_EDGE_STYLE, MOSS_PAPER_STYLE } from './moss-style.data';

export const MOSS_THEME_STORAGE_KEY = 'moss.appearance';

export const MOSS_DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

export const MOSS_DEFAULT_THEME: TectraPresetSource = {
  style: MOSS_CLASSIC_STYLE,
  primary: 'cyan',
  surface: 'ink',
};

export const MOSS_DEFAULT_RIPPLE = true;

export const MOSS_STYLES: TectraStyle[] = [MOSS_CLASSIC_STYLE, MOSS_EDGE_STYLE, MOSS_PAPER_STYLE];
