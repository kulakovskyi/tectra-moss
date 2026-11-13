import { provideTranslocoScope } from '@jsverse/transloco';
import { PROFILE_PASSWORD_SCOPE } from '../data/profile-password-scope.data';

export function provideProfilePasswordScope() {
  return provideTranslocoScope(PROFILE_PASSWORD_SCOPE);
}
