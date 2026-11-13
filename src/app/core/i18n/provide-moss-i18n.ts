import { EnvironmentProviders, inject, isDevMode, provideAppInitializer } from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { EmptyTranslocoLoader } from './empty-transloco.loader';
import { MOSS_DEFAULT_LANGUAGE, MOSS_LANGUAGES } from './moss-language.data';
import { MossLanguageService } from './moss-language.service';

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
      loader: EmptyTranslocoLoader,
    }),
    provideAppInitializer(() => inject(MossLanguageService).restoreLanguage()),
  ];
}
