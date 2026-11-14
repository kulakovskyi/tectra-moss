import { TxPassThroughPart } from '@tectra-ng/core/config';
import { TxRadioButtonPart } from '@tectra-ng/ui/radio-button';
import {
  ACCENT_PALETTES,
  PRIMARY_ORDER,
  SURFACE_PALETTES,
  TectraPrimary,
  TectraSurface,
} from '@tectra-ng/tokens';
import { swatchRadioDt } from '../functions/swatch-radio-dt';
import { ThemeSwatch } from '../types/theme-swatch.interface';

export const PRIMARY_SWATCHES: readonly ThemeSwatch<TectraPrimary>[] = PRIMARY_ORDER.map(
  (value) => ({
    value,
    dt: swatchRadioDt(value === 'noir' ? 'var(--tx-text-primary)' : ACCENT_PALETTES[value][500]),
  }),
);

export const SURFACE_SWATCHES: readonly ThemeSwatch<TectraSurface>[] = (
  Object.keys(SURFACE_PALETTES) as TectraSurface[]
).map((value) => ({ value, dt: swatchRadioDt(SURFACE_PALETTES[value][500]) }));

export const THEME_PALETTE_SWATCHES_PT: Partial<Record<'root', TxPassThroughPart>> = {
  root: {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(9, auto)',
      justifyContent: 'space-between',
      columnGap: '0',
      rowGap: 'var(--tx-radio-button-gap)',
    },
  },
};

export const THEME_SWATCH_PT: Partial<Record<TxRadioButtonPart, TxPassThroughPart>> = {
  root: { style: { gap: '0' } },
};
