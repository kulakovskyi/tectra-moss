import { GalleryOrgPerson } from '../types/gallery-org-person.interface';

export function orgParentIds(people: readonly GalleryOrgPerson[]): string[] {
  return people.flatMap((person) =>
    person.reports.length ? [person.id, ...orgParentIds(person.reports)] : [],
  );
}
