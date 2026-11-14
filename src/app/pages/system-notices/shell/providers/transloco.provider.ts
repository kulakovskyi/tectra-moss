import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideSystemNoticesScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.SystemNotices,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
