import { TectraDeepPartial, TectraPreset } from '@tectra-ng/themes';

export const MOSS_PRESET_OVERRIDES: TectraDeepPartial<TectraPreset> = {
  components: {
    statTile: {
      root: { borderRadius: 'var(--tx-card-border-radius)' },
    },
    chart: {
      series: { color2: 'var(--tx-blue-400)' },
      rankLine: { color2: 'var(--tx-blue-400)' },
      waterfall: { totalColor: 'var(--tx-chart-series-color6)' },
    },
  },
};
