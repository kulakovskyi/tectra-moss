import { provideTranslocoScope } from '@jsverse/transloco';
import { INBOX_SCOPE } from '../data/inbox-scope.data';

export function provideInboxPageScope() {
  return provideTranslocoScope(INBOX_SCOPE);
}
