import { provideTranslocoScope } from '@jsverse/transloco';
import { HELP_CENTER_SCOPE } from '../data/help-center-scope.data';

export function provideHelpCenterScope() {
  return provideTranslocoScope(HELP_CENTER_SCOPE);
}
