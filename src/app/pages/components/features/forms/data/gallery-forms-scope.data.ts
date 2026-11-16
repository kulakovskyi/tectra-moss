import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const GALLERY_FORMS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.GalleryForms,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
