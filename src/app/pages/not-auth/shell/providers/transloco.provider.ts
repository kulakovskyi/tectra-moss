import { provideTranslocoScope } from '@jsverse/transloco';
import { NOT_AUTH_SCOPE } from '../data/not-auth-scope.data';

export function provideNotAuthScope() {
  return provideTranslocoScope(NOT_AUTH_SCOPE);
}
