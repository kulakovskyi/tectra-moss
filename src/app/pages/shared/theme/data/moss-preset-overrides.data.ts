import { TectraDeepPartial, TectraPreset } from '@tectra-ng/themes';

export const MOSS_PRESET_OVERRIDES: TectraDeepPartial<TectraPreset> = {
  components: {
    filtersPanel: {
      button: { borderRadius: 'var(--tx-button-border-radius)' },
    },
    table: {
      row: { selectedColor: 'var(--tx-text-primary)' },
    },
  },
};
