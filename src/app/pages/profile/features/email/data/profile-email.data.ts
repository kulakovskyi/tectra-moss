import { MS_IN_MINUTE } from '@tectra-ng/utils/date';
import { EmailUsage } from '../types/profile-email.interface';

export const EMAIL_CODE_LENGTH = 6;

export const EMAIL_CODE_ENDING_SOON_MS = 2 * MS_IN_MINUTE;

export const EMAIL_CONFETTI_DELAY_MS = 260;

export const EMAIL_CHANGE_STEPS = ['email', 'code', 'done'];

export const EMAIL_USAGES: readonly EmailUsage[] = [
  { key: 'password', icon: 'key' },
  { key: 'alerts', icon: 'bell' },
  { key: 'access', icon: 'lock' },
];
