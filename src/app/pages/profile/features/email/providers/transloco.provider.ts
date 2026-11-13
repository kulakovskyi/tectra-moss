import { provideTranslocoScope } from '@jsverse/transloco';
import { PROFILE_EMAIL_SCOPE } from '../data/profile-email-scope.data';

export function provideProfileEmailScope() {
  return provideTranslocoScope(PROFILE_EMAIL_SCOPE);
}
