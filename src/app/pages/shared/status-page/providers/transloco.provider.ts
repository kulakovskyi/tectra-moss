import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';
import { STATUS_PAGE_TEXTS } from '../data/status-page-texts.data';

export function provideStatusPageScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.StatusPage,
    loader: scopeLoader((language) => Promise.resolve(STATUS_PAGE_TEXTS[language])),
  });
}
