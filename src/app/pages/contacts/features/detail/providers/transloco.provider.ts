import { provideTranslocoScope } from '@jsverse/transloco';
import { CONTACT_DETAIL_SCOPE } from '../data/contact-detail-scope.data';

export function provideContactDetailScope() {
  return provideTranslocoScope(CONTACT_DETAIL_SCOPE);
}
