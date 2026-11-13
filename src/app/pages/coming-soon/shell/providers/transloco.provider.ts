import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideComingSoonScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.ComingSoon,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
