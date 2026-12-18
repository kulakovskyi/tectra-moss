import {
  deepMerge,
  joinCss,
  TectraComponentTokens,
  TectraDeepPartial,
  TectraPalettes,
  TectraSemanticTokens,
  TectraStyle,
} from '@tectra-ng/themes';

function mossLight({ surface }: TectraPalettes): TectraDeepPartial<TectraSemanticTokens> {
  return {
    surface: { ground: surface[50] },
    content: {
      radius: 'var(--tx-radius-xl)',
      shadow: joinCss(
        '0 1px 2px color-mix(in srgb, ',
        surface[950],
        ', transparent 94%), 0 10px 28px -14px color-mix(in srgb, ',
        surface[950],
        ', transparent 88%)',
      ),
    },
  };
}

function mossDark({ surface }: TectraPalettes): TectraDeepPartial<TectraSemanticTokens> {
  return {
    content: {
      radius: 'var(--tx-radius-xl)',
      shadow: joinCss('inset 0 1px 0 color-mix(in srgb, ', surface[0], ', transparent 95%)'),
    },
  };
}

export function withMossLayout(
  style: TectraStyle,
  components: TectraDeepPartial<TectraComponentTokens>,
): TectraStyle {
  return {
    ...style,
    light: (palettes) => deepMerge(style.light?.(palettes) ?? {}, mossLight(palettes)),
    dark: (palettes) => deepMerge(style.dark?.(palettes) ?? {}, mossDark(palettes)),
    components: deepMerge(style.components ?? {}, components),
  };
}
