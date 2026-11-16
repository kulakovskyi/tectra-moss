import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const GALLERY_MEDIA_SCOPE: ProviderScope = {
  scope: MossTranslationScope.GalleryMedia,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
