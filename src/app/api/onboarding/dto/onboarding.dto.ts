import { OnboardingStepId } from './onboarding-step-id.enum';

export interface OnboardingStep {
  id: OnboardingStepId;
  done: boolean;
  completedAt: string | null;
}

export interface OnboardingProgress {
  steps: OnboardingStep[];
}

export interface OnboardingStepPatch {
  done: boolean;
}
