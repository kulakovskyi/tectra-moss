import { EnvironmentProviders, inject, isDevMode, provideAppInitializer } from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { EmptyTranslocoLoaderService } from '../services/empty-transloco-loader.service';
import { MOSS_DEFAULT_LANGUAGE, MOSS_LANGUAGES } from '../data/moss-languages.data';
import { MossLanguageService } from '../services/moss-language.service';

export function provideMossI18n(): EnvironmentProviders[] {
  return [
    ...provideTransloco({
      config: {
        availableLangs: [...MOSS_LANGUAGES],
        defaultLang: MOSS_DEFAULT_LANGUAGE,
        fallbackLang: MOSS_DEFAULT_LANGUAGE,
        missingHandler: { useFallbackTranslation: true, logMissingKey: isDevMode() },
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: EmptyTranslocoLoaderService,
    }),
    provideAppInitializer(() => inject(MossLanguageService).restoreLanguage()),
  ];
}
