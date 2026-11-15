import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const USERS_PAGE_SCOPE: ProviderScope = {
  scope: MossTranslationScope.UsersPage,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
