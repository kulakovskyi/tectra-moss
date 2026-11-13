import { provideTranslocoScope } from '@jsverse/transloco';
import { CONTACT_FORM_SCOPE } from '../data/contact-form-scope.data';

export function provideContactFormScope() {
  return provideTranslocoScope(CONTACT_FORM_SCOPE);
}
