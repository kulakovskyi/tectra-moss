import { provideTranslocoScope } from '@jsverse/transloco';
import { DEVELOPERS_SCOPE } from '../data/developers-scope.data';

export function provideDevelopersPageScope() {
  return provideTranslocoScope(DEVELOPERS_SCOPE);
}
