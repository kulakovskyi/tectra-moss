import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideResetPasswordScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.ResetPassword,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
