import { provideTranslocoScope } from '@jsverse/transloco';
import { SETTINGS_INTEGRATIONS_SCOPE } from '../data/settings-integrations-scope.data';

export function provideSettingsIntegrationsScope() {
  return provideTranslocoScope(SETTINGS_INTEGRATIONS_SCOPE);
}
