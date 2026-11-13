import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideForbiddenScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.Forbidden,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
