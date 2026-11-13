import { AUTH_PASSWORD_MIN_LENGTH } from '@moss-pages/shared/auth-flow';
import { PasswordRule } from '../types/profile-password.interface';

export function passwordRules(newPassword: string, currentPassword: string): PasswordRule[] {
  return [
    { key: 'length', ok: newPassword.length >= AUTH_PASSWORD_MIN_LENGTH },
    { key: 'lower', ok: /\p{Ll}/u.test(newPassword) },
    { key: 'upper', ok: /\p{Lu}/u.test(newPassword) },
    { key: 'digit', ok: /\d/.test(newPassword) },
    { key: 'different', ok: !!newPassword && newPassword !== currentPassword },
  ];
}
