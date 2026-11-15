import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const PROFILE_SESSIONS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ProfileSessions,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
