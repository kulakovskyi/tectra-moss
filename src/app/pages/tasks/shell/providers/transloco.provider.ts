import { provideTranslocoScope } from '@jsverse/transloco';
import { TASKS_SCOPE } from '../data/tasks-scope.data';

export function provideTasksPageScope() {
  return provideTranslocoScope(TASKS_SCOPE);
}
