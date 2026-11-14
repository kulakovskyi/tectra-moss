import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const CONTACT_DETAIL_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ContactDetail,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
