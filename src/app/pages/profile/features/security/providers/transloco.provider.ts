import { provideTranslocoScope } from '@jsverse/transloco';
import { PROFILE_SECURITY_SCOPE } from '../data/profile-security-scope.data';

export function provideProfileSecurityScope() {
  return provideTranslocoScope(PROFILE_SECURITY_SCOPE);
}
