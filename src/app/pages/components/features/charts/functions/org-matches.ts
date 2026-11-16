import { normalizeSearch } from '@tectra-ng/utils/filter';
import { GalleryOrgPerson } from '../types/gallery-org-person.interface';

export function orgMatches(
  people: readonly GalleryOrgPerson[],
  query: string,
  roles: Record<string, string>,
): string[] {
  const needle = normalizeSearch(query);
  if (!needle) {
    return [];
  }
  return people.flatMap((person) => [
    ...(normalizeSearch(`${person.name ?? ''} ${roles[person.role] ?? ''}`).includes(needle)
      ? [person.id]
      : []),
    ...orgMatches(person.reports, query, roles),
  ]);
}
