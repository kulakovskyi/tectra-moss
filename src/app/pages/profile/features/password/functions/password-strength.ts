import { PASSWORD_LONG_LENGTH } from '../data/profile-password.data';
import { PasswordRule, PasswordStrength } from '../types/profile-password.interface';

export function passwordStrength(rules: PasswordRule[], password: string): PasswordStrength {
  if (!password) {
    return { score: 0, key: 'empty', tone: 'neutral' };
  }
  const policy = rules.filter((rule) => rule.key !== 'different');
  const met = policy.filter((rule) => rule.ok).length;
  if (met < policy.length) {
    return met <= 2
      ? { score: 1, key: 'weak', tone: 'danger' }
      : { score: 2, key: 'fair', tone: 'warn' };
  }
  return password.length >= PASSWORD_LONG_LENGTH
    ? { score: 4, key: 'strong', tone: 'success' }
    : { score: 3, key: 'good', tone: 'primary' };
}
