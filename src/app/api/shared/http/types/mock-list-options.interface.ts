export interface MockListOptions<T> {
  searchIn: readonly (keyof T)[];
  filter?: (row: T) => boolean;
  sortValue?: (row: T, field: string) => unknown;
}
