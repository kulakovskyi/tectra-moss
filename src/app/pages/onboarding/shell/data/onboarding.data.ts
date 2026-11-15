import { OnboardingStepId } from '@moss-api/onboarding';
import { OnboardingStepGuide } from '../types/onboarding-step-guide.interface';

export const ONBOARDING_STEP_GUIDES: Record<OnboardingStepId, OnboardingStepGuide> = {
  [OnboardingStepId.ConnectEmail]: {
    route: '/settings/integrations',
    icon: 'envelope',
    minutes: 2,
  },
  [OnboardingStepId.ImportContacts]: { route: '/contacts/import', icon: 'file-import', minutes: 5 },
  [OnboardingStepId.InviteTeam]: { route: '/users', icon: 'user-plus', minutes: 2 },
  [OnboardingStepId.CreatePipeline]: { route: '/deals', icon: 'objects-column', minutes: 4 },
  [OnboardingStepId.SetUpInvoices]: { route: '/invoices', icon: 'receipt', minutes: 3 },
};

export const ONBOARDING_SKELETON_STEPS = [1, 2, 3, 4, 5];
