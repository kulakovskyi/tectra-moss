import { Observable } from 'rxjs';
import { TeamReport } from '../dto/team-report.dto';
import { TeamReportPeriod } from '../dto/team-report-period.enum';

export abstract class TeamReportApiService {
  abstract getTeamReport(period: TeamReportPeriod): Observable<TeamReport>;
}
