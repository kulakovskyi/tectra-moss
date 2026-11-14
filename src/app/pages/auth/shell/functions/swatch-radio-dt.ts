import { TectraDeepPartial, TectraRadioButtonTokens } from '@tectra-ng/themes';

export function swatchRadioDt(color: string): TectraDeepPartial<TectraRadioButtonTokens> {
  return {
    root: {
      borderColor: color,
      hoverBorderColor: color,
      background: color,
      filledBackground: color,
      checkedBorderColor: color,
      checkedBackground: color,
      checkedHoverBorderColor: color,
      checkedHoverBackground: color,
      dotColor: 'var(--tx-surface-card)',
    },
  };
}
