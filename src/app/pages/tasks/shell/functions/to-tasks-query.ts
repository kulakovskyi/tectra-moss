import { TasksQuery } from '@moss-api/tasks';
import { TasksFilters } from '../types/tasks-filters.interface';

export function toTasksQuery(filters: TasksFilters): TasksQuery {
  return {
    page: filters.page,
    limit: filters.limit,
    sortField: filters.sortField,
    sortOrder: filters.sortOrder,
    search: filters.search,
    view: filters.view,
  };
}
