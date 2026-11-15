import { provideTranslocoScope } from '@jsverse/transloco';
import { PROJECTS_SCOPE } from '../data/projects-scope.data';

export function provideProjectsTimelineScope() {
  return provideTranslocoScope(PROJECTS_SCOPE);
}
