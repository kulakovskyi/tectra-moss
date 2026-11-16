import { TectraDeepPartial, TectraPreset } from '@tectra-ng/themes';

export const MOSS_PRESET_OVERRIDES: TectraDeepPartial<TectraPreset> = {
  components: {
    card: {
      root: { borderRadius: 'var(--tx-radius-lg)', shadow: 'none' },
    },
    panel: {
      root: { borderRadius: 'var(--tx-radius-lg)' },
    },
    statTile: {
      root: { borderRadius: 'var(--tx-radius-lg)' },
    },
    tabs: {
      segmented: {
        background: 'var(--tx-tabs-raised-background)',
        borderColor: 'var(--tx-tabs-raised-ring-color)',
      },
      pills: {
        background: 'var(--tx-tabs-raised-background)',
        ringColor: 'var(--tx-tabs-raised-ring-color)',
        tab: {
          activeBackground: 'var(--tx-tabs-raised-pills-active-background)',
          activeColor: 'var(--tx-tabs-raised-pills-active-color)',
          activeShadow: 'var(--tx-tabs-raised-pills-active-shadow)',
        },
      },
    },
    chart: {
      series: { color2: 'var(--tx-blue-400)' },
      rankLine: { color2: 'var(--tx-blue-400)' },
      waterfall: { totalColor: 'var(--tx-chart-series-color6)' },
    },
  },
};
