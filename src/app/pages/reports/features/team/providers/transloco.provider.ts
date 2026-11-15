import { provideTranslocoScope } from '@jsverse/transloco';
import { TEAM_REPORT_SCOPE } from '../data/team-report-scope.data';

export function provideTeamReportScope() {
  return provideTranslocoScope(TEAM_REPORT_SCOPE);
}
