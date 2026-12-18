import {
  joinCss,
  lightDark,
  TECTRA_STYLES,
  TectraComponentTokens,
  TectraDeepPartial,
  tokenRef,
} from '@tectra-ng/themes';
import { withMossLayout } from '../functions/with-moss-layout';

export const MOSS_LAYOUT_TOKENS: TectraDeepPartial<TectraComponentTokens> = {
  pageHeader: {
    root: { gap: '20px' },
    heading: { gap: '6px' },
    title: {
      fontSize: 'clamp(22px, 1.4vw + 14px, 30px)',
      lineHeight: '1.15',
      letterSpacing: '-0.025em',
    },
    subtitle: { fontSize: '14.5px', lineHeight: '22px' },
    actions: { gap: '10px' },
  },
  appLayout: {
    topbar: { minHeight: '64px', padding: '12px 32px 12px 0', mobilePaddingStart: '16px' },
    sidebar: {
      width: '256px',
      headerHeight: '64px',
      headerPadding: '0 16px 0 24px',
      logoSize: '28px',
      nameFontSize: '17px',
      menuPadding: '4px 0 32px',
    },
    content: { padding: '12px 40px 32px', mobilePadding: '12px 16px 24px', maxWidth: '1360px' },
  },
  panelMenu: {
    sidebar: {
      sectionPadding: '22px 28px 8px',
      sectionFontSize: '11px',
      sectionColor: lightDark(tokenRef('surface-400'), tokenRef('surface-500')),
      itemMargin: '1px 14px',
      itemPadding: '8px 12px 8px 14px',
      iconSize: '16px',
      iconGap: '12px',
      itemColor: lightDark(tokenRef('surface-600'), tokenRef('surface-300')),
      activeBackground: tokenRef('primary-soft'),
      activeColor: tokenRef('primary-soft-text'),
      activeHoverBackground: tokenRef('primary-soft'),
      iconColor: lightDark(tokenRef('surface-400'), tokenRef('surface-500')),
      indent1: '14px',
      indent2: '42px',
      indent3: '50px',
    },
  },
  card: {
    root: {
      padding: '24px',
      gap: '16px',
      titleFontSize: '16px',
      subtitleFontSize: tokenRef('font-size-sm'),
    },
  },
  selectButton: {
    root: {
      borderColor: 'transparent',
      background: lightDark(tokenRef('surface-100'), tokenRef('surface-800')),
    },
    item: {
      fontWeight: tokenRef('font-weight-medium'),
      hoverBackground: 'transparent',
      activeBackground: lightDark(tokenRef('surface-0'), tokenRef('surface-600')),
      activeColor: tokenRef('text-primary'),
      activeShadow: joinCss(
        '0 1px 2px color-mix(in srgb, ',
        tokenRef('surface-950'),
        ' 12%, transparent), 0 1px 1px color-mix(in srgb, ',
        tokenRef('surface-950'),
        ' 6%, transparent)',
      ),
    },
  },
  filtersPanel: {
    root: { padding: '16px 20px' },
  },
};

export const MOSS_CLASSIC_STYLE = withMossLayout(TECTRA_STYLES.tectra, MOSS_LAYOUT_TOKENS);
export const MOSS_EDGE_STYLE = withMossLayout(TECTRA_STYLES.edge, MOSS_LAYOUT_TOKENS);
export const MOSS_PAPER_STYLE = withMossLayout(TECTRA_STYLES.paper, MOSS_LAYOUT_TOKENS);
