import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideNotFoundScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.NotFound,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
