import { provideTranslocoScope } from '@jsverse/transloco';
import { CONTACT_STATUS_SCOPE } from '../data/contact-status-scope.data';

export function provideContactStatusScope() {
  return provideTranslocoScope(CONTACT_STATUS_SCOPE);
}
