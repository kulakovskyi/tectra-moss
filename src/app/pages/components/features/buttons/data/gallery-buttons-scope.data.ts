import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const GALLERY_BUTTONS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.GalleryButtons,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
