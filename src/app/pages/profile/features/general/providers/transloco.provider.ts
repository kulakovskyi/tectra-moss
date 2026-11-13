import { provideTranslocoScope } from '@jsverse/transloco';
import { PROFILE_GENERAL_SCOPE } from '../data/profile-general-scope.data';

export function provideProfileGeneralScope() {
  return provideTranslocoScope(PROFILE_GENERAL_SCOPE);
}
