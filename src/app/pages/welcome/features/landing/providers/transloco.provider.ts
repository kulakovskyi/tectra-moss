import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideLandingScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.Landing,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
