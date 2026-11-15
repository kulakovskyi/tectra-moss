import { provideTranslocoScope } from '@jsverse/transloco';
import { SETTINGS_WORKSPACE_SCOPE } from '../data/settings-workspace-scope.data';

export function provideSettingsWorkspaceScope() {
  return provideTranslocoScope(SETTINGS_WORKSPACE_SCOPE);
}
