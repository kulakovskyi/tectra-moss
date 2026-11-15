import { provideTranslocoScope } from '@jsverse/transloco';
import { QUOTE_WIZARD_SCOPE } from '../data/quote-wizard-scope.data';

export function provideQuoteWizardScope() {
  return provideTranslocoScope(QUOTE_WIZARD_SCOPE);
}
