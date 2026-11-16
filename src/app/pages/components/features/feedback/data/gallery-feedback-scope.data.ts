import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const GALLERY_FEEDBACK_SCOPE: ProviderScope = {
  scope: MossTranslationScope.GalleryFeedback,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
