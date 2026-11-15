import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const AUDIT_LOG_SCOPE: ProviderScope = {
  scope: MossTranslationScope.AuditLogPage,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
