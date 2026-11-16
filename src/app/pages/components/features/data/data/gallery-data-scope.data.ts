import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const GALLERY_DATA_SCOPE: ProviderScope = {
  scope: MossTranslationScope.GalleryData,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
