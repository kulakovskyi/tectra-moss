import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideForgotPasswordScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.ForgotPassword,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
