import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { OnboardingApiService } from '../api/onboarding-api.service';
import { OnboardingHttpApiService } from '../api/onboarding-http-api.service';
import { OnboardingMockApiService } from '../api/onboarding-mock-api.service';

export function provideOnboardingApi(mode: ApiMode): Provider {
  return {
    provide: OnboardingApiService,
    useExisting: mode === 'http' ? OnboardingHttpApiService : OnboardingMockApiService,
  };
}
