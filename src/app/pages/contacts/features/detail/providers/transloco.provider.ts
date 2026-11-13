import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideContactDetailScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.ContactDetail,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
