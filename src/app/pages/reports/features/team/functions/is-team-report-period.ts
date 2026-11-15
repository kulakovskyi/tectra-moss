import { TeamReportPeriod } from '@moss-api/team-report';

export function isTeamReportPeriod(value: unknown): value is TeamReportPeriod {
  return Object.values<unknown>(TeamReportPeriod).includes(value);
}
