import { AbstractControl, ValidationErrors } from '@angular/forms';
import { USERS_EMAIL_PATTERN } from '../data/users-page.data';

export function inviteEmailsValidator(control: AbstractControl): ValidationErrors | null {
  const value: unknown = control.value;
  if (!Array.isArray(value)) {
    return null;
  }
  const invalid = value.filter(
    (email): email is string => typeof email === 'string' && !USERS_EMAIL_PATTERN.test(email),
  );
  return invalid.length ? { invalidEmails: { emails: invalid } } : null;
}
