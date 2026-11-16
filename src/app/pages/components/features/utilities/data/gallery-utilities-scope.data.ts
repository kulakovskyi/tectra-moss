import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const GALLERY_UTILITIES_SCOPE: ProviderScope = {
  scope: MossTranslationScope.GalleryUtilities,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
