import { TwoFactorChallenge } from '@moss-api/auth';

export interface PendingChallenge extends TwoFactorChallenge {
  remember: boolean;
}
