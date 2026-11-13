import { provideTranslocoScope } from '@jsverse/transloco';
import { PROFILE_SCOPE } from '../data/profile-scope.data';

export function provideProfileScope() {
  return provideTranslocoScope(PROFILE_SCOPE);
}
