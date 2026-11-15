import { TxOrgChartNode, TxOrgChartPill } from '@tectra-ng/charts/org-chart';
import { OrgPerson, SalesRegion } from '@moss-api/org-chart';
import {
  ORG_CHART_FOLDED_ROLES,
  ORG_CHART_MINIMAP_TONES,
  ORG_CHART_QUOTA_GOOD,
  ORG_CHART_QUOTA_LOW,
} from '../data/org-chart.data';
import { OrgChartNodeTexts } from '../types/org-chart-node-texts.interface';

function personPills(person: OrgPerson, texts: OrgChartNodeTexts): TxOrgChartPill[] {
  const pills: TxOrgChartPill[] = [];
  if (person.name === null) {
    pills.push({ label: texts.hiring, tone: 'info', icon: 'user-plus' });
  }
  if (person.region !== SalesRegion.Global) {
    pills.push({ label: texts.regions[person.region] ?? '', icon: 'globe' });
  }
  if (person.quotaAttainment !== null) {
    pills.push({
      label: texts.formatQuota(person.quotaAttainment / 100),
      icon: 'chart-line',
      tone:
        person.quotaAttainment >= ORG_CHART_QUOTA_GOOD
          ? 'success'
          : person.quotaAttainment < ORG_CHART_QUOTA_LOW
            ? 'warn'
            : 'neutral',
    });
  }
  return pills;
}

export function orgChartNodes(
  people: readonly OrgPerson[],
  texts: OrgChartNodeTexts,
): TxOrgChartNode[] {
  return people.map((person) => ({
    id: person.id,
    kind: 'person',
    title: person.name ?? texts.openRole,
    subtitle: texts.roles[person.role] ?? '',
    avatar: person.name ? { name: person.name } : undefined,
    icon: person.name ? undefined : 'user-plus',
    pills: personPills(person, texts),
    minimapTone: ORG_CHART_MINIMAP_TONES[person.role],
    collapsible: person.reports.length > 0,
    expanded: person.reports.length > 0 && !ORG_CHART_FOLDED_ROLES.includes(person.role),
    children: person.reports.length ? orgChartNodes(person.reports, texts) : undefined,
  }));
}
