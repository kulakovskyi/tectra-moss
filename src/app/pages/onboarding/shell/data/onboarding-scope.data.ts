import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const ONBOARDING_SCOPE: ProviderScope = {
  scope: MossTranslationScope.OnboardingPage,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
