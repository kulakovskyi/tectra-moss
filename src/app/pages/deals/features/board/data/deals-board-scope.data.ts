import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const DEALS_BOARD_SCOPE: ProviderScope = {
  scope: MossTranslationScope.DealsBoard,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
