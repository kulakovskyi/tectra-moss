import { provideTranslocoScope } from '@jsverse/transloco';
import { AUTH_SCOPE } from '../data/auth-scope.data';

export function provideAuthScope() {
  return provideTranslocoScope(AUTH_SCOPE);
}
