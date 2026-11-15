import { provideTranslocoScope } from '@jsverse/transloco';
import { SETTINGS_BILLING_SCOPE } from '../data/settings-billing-scope.data';

export function provideSettingsBillingScope() {
  return provideTranslocoScope(SETTINGS_BILLING_SCOPE);
}
