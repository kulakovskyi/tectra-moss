import { createTectraPreset, definePreset, softStyle } from '@tectra-ng/themes';

export const MOSS_PRESET = definePreset(
  createTectraPreset({
    style: softStyle,
    primary: 'emerald',
    surface: 'ink',
  }),
  {
    components: {
      filtersPanel: {
        button: { borderRadius: 'var(--tx-button-border-radius)' },
      },
      table: {
        row: { selectedColor: 'var(--tx-text-primary)' },
      },
    },
  },
);
