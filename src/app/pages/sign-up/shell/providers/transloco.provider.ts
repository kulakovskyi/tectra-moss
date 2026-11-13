import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideSignUpScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.SignUp,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
