import { OnboardingStep } from '../dto/onboarding.dto';

export function isOnboardingStep(value: unknown): value is OnboardingStep {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'done' in value &&
    typeof value.done === 'boolean'
  );
}
