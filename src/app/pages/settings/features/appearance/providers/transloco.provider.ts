import { provideTranslocoScope } from '@jsverse/transloco';
import { SETTINGS_APPEARANCE_SCOPE } from '../data/settings-appearance-scope.data';

export function provideSettingsAppearanceScope() {
  return provideTranslocoScope(SETTINGS_APPEARANCE_SCOPE);
}
