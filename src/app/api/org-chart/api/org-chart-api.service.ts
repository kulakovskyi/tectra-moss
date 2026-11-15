import { Observable } from 'rxjs';
import { OrgChart, OrgChartQuery } from '../dto/org-chart.dto';

export abstract class OrgChartApiService {
  abstract getOrgChart(query: OrgChartQuery): Observable<OrgChart>;
}
