import { provideTranslocoScope } from '@jsverse/transloco';
import { PROFILE_SESSIONS_SCOPE } from '../data/profile-sessions-scope.data';

export function provideProfileSessionsScope() {
  return provideTranslocoScope(PROFILE_SESSIONS_SCOPE);
}
