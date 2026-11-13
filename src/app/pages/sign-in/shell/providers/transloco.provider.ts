import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideSignInScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.SignIn,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
