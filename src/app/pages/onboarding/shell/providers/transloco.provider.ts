import { provideTranslocoScope } from '@jsverse/transloco';
import { ONBOARDING_SCOPE } from '../data/onboarding-scope.data';

export function provideOnboardingPageScope() {
  return provideTranslocoScope(ONBOARDING_SCOPE);
}
