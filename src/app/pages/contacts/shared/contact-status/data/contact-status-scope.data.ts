import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const CONTACT_STATUS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ContactStatus,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
