import { SalesRegion } from './sales-region.enum';
import { SalesRole } from './sales-role.enum';

export interface OrgPerson {
  id: string;
  name: string | null;
  role: SalesRole;
  region: SalesRegion;
  quotaAttainment: number | null;
  reports: OrgPerson[];
}

export interface OrgChartSummary {
  headcount: number;
  leads: number;
  reps: number;
  openRoles: number;
}

export interface OrgChart {
  summary: OrgChartSummary;
  people: OrgPerson[];
}

export interface OrgChartQuery {
  region: SalesRegion | null;
}
