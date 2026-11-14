import { provideTranslocoScope } from '@jsverse/transloco';
import { SYSTEM_NOTICES_SCOPE } from '../data/system-notices-scope.data';

export function provideSystemNoticesScope() {
  return provideTranslocoScope(SYSTEM_NOTICES_SCOPE);
}
