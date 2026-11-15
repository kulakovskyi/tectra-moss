import { MS_IN_DAY } from '@tectra-ng/utils/date';
import { OnboardingStep } from '../dto/onboarding.dto';
import { OnboardingStepId } from '../dto/onboarding-step-id.enum';

export const MOCK_ONBOARDING_STORAGE_KEY = 'moss.mock.onboarding';

export const ONBOARDING_STEP_ORDER: readonly OnboardingStepId[] = [
  OnboardingStepId.ConnectEmail,
  OnboardingStepId.ImportContacts,
  OnboardingStepId.InviteTeam,
  OnboardingStepId.CreatePipeline,
  OnboardingStepId.SetUpInvoices,
];

export function createOnboardingFixtures(now: number): OnboardingStep[] {
  return ONBOARDING_STEP_ORDER.map((id, index) => ({
    id,
    done: index === 0,
    completedAt: index === 0 ? new Date(now - 2 * MS_IN_DAY).toISOString() : null,
  }));
}

export function createEmptyOnboarding(): OnboardingStep[] {
  return ONBOARDING_STEP_ORDER.map((id) => ({ id, done: false, completedAt: null }));
}
