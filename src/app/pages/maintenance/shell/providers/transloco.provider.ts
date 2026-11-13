import { provideTranslocoScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export function provideMaintenanceScope() {
  return provideTranslocoScope({
    scope: MossTranslationScope.Maintenance,
    loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
  });
}
