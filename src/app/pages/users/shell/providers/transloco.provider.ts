import { provideTranslocoScope } from '@jsverse/transloco';
import { USERS_PAGE_SCOPE } from '../data/users-page-scope.data';

export function provideUsersPageScope() {
  return provideTranslocoScope(USERS_PAGE_SCOPE);
}
