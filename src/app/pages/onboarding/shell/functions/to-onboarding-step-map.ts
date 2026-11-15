import { OnboardingStep, OnboardingStepId } from '@moss-api/onboarding';

export function toOnboardingStepMap(
  steps: readonly OnboardingStep[],
): Record<OnboardingStepId, OnboardingStep> {
  const stepOf = (id: OnboardingStepId): OnboardingStep =>
    steps.find((step) => step.id === id) ?? { id, done: false, completedAt: null };
  return {
    [OnboardingStepId.ConnectEmail]: stepOf(OnboardingStepId.ConnectEmail),
    [OnboardingStepId.ImportContacts]: stepOf(OnboardingStepId.ImportContacts),
    [OnboardingStepId.InviteTeam]: stepOf(OnboardingStepId.InviteTeam),
    [OnboardingStepId.CreatePipeline]: stepOf(OnboardingStepId.CreatePipeline),
    [OnboardingStepId.SetUpInvoices]: stepOf(OnboardingStepId.SetUpInvoices),
  };
}
