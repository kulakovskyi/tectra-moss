import { ListPage } from '../types/list-page.interface';
import { ListQuery } from '../types/list-query.interface';
import { MockListOptions } from '../types/mock-list-options.interface';

export function mockListPage<T extends object>(
  rows: readonly T[],
  query: ListQuery,
  options: MockListOptions<T>,
): ListPage<T> {
  const search = query.search.trim().toLowerCase();
  const matched = rows.filter(
    (row) =>
      (!search ||
        options.searchIn.some((key) =>
          String(row[key] ?? '')
            .toLowerCase()
            .includes(search),
        )) &&
      (options.filter?.(row) ?? true),
  );
  const sorted = query.sortField && query.sortOrder ? sortRows(matched, query, options) : matched;
  const start = (query.page - 1) * query.limit;
  return { items: sorted.slice(start, start + query.limit), total: matched.length };
}

function sortRows<T extends object>(rows: T[], query: ListQuery, options: MockListOptions<T>): T[] {
  const field = query.sortField ?? '';
  const direction = query.sortOrder === 'desc' ? -1 : 1;
  const valueOf = (row: T): unknown =>
    options.sortValue ? options.sortValue(row, field) : (row as Record<string, unknown>)[field];
  return [...rows].sort((a, b) => compareValues(valueOf(a), valueOf(b), direction));
}

function compareValues(a: unknown, b: unknown, direction: number): number {
  const aEmpty = a === null || a === undefined || a === '';
  const bEmpty = b === null || b === undefined || b === '';
  if (aEmpty || bEmpty) {
    return Number(aEmpty) - Number(bEmpty);
  }
  return compareFilled(a, b) * direction;
}

function compareFilled(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}
