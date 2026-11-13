import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';
import { ERROR_PAGE_TEXTS } from '../data/error-page-texts.data';

export function provideErrorPageScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.ErrorPage,
    loader: scopeLoader((language) => Promise.resolve(ERROR_PAGE_TEXTS[language])),
  });
}
