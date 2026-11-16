import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const GALLERY_CHARTS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.GalleryCharts,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
