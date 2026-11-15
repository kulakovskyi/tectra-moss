import { Observable } from 'rxjs';
import { OnboardingProgress, OnboardingStepPatch } from '../dto/onboarding.dto';
import { OnboardingStepId } from '../dto/onboarding-step-id.enum';

export abstract class OnboardingApiService {
  abstract getOnboarding(): Observable<OnboardingProgress>;
  abstract updateOnboardingStep(
    id: OnboardingStepId,
    patch: OnboardingStepPatch,
  ): Observable<OnboardingProgress>;
  abstract resetOnboarding(): Observable<OnboardingProgress>;
}
