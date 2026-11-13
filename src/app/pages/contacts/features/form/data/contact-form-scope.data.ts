import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const CONTACT_FORM_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ContactForm,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
