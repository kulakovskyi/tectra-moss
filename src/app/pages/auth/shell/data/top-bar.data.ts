import {
  TectraButtonTokens,
  TectraDeepPartial,
  TectraOverlayBadgeTokens,
  TectraPopoverTokens,
} from '@tectra-ng/themes';

export const TOP_BAR_POPOVER_DT: TectraDeepPartial<TectraPopoverTokens> = {
  root: { borderRadius: 'var(--tx-radius-md)' },
};

export const TOP_BAR_ICON_BUTTON_DT: TectraDeepPartial<TectraButtonTokens> = {
  root: {
    raisedShadow: 'var(--tx-shadow-field)',
    secondary: {
      background: 'var(--tx-surface-card)',
      hoverBackground: 'var(--tx-surface-hover)',
      activeBackground: 'var(--tx-surface-hover)',
      borderColor: 'color-mix(in srgb, var(--tx-text-primary) 14%, transparent)',
      hoverBorderColor: 'color-mix(in srgb, var(--tx-text-primary) 22%, transparent)',
      activeBorderColor: 'color-mix(in srgb, var(--tx-text-primary) 22%, transparent)',
      color: 'var(--tx-text-muted)',
      hoverColor: 'var(--tx-text-primary)',
      activeColor: 'var(--tx-text-primary)',
    },
  },
};

export const TOP_BAR_BADGE_DT: TectraDeepPartial<TectraOverlayBadgeTokens> = {
  root: { offset: '18%' },
};
