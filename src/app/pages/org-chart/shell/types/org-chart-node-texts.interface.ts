import { SalesRegion, SalesRole } from '@moss-api/org-chart';

export interface OrgChartNodeTexts {
  roles: Partial<Record<SalesRole, string>>;
  regions: Partial<Record<SalesRegion, string>>;
  openRole: string;
  hiring: string;
  formatQuota: (value: number) => string;
}
