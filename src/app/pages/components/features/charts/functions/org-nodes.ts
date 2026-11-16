import { TxOrgChartNode } from '@tectra-ng/charts/org-chart';
import { GalleryOrgPerson } from '../types/gallery-org-person.interface';
import { GalleryOrgTexts } from '../types/gallery-org-texts.interface';

export function orgNodes(
  people: readonly GalleryOrgPerson[],
  collapsed: ReadonlySet<string>,
  texts: GalleryOrgTexts,
): TxOrgChartNode[] {
  return people.map((person) => ({
    id: person.id,
    title: person.name ?? texts.openRole,
    subtitle: texts.roles[person.role] ?? '',
    avatar: person.name ? { name: person.name } : undefined,
    icon: person.name ? undefined : 'user-plus',
    pills: [
      person.name
        ? { label: texts.teams[person.team] ?? '', icon: 'users' }
        : { label: texts.hiring, tone: 'info', icon: 'user-plus' },
    ],
    collapsible: person.reports.length > 0,
    expanded: person.reports.length > 0 && !collapsed.has(person.id),
    children: person.reports.length ? orgNodes(person.reports, collapsed, texts) : undefined,
  }));
}
