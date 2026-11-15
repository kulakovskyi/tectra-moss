import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { OrgChartApiService } from './org-chart-api.service';
import { OrgChart, OrgChartQuery } from '../dto/org-chart.dto';

@Injectable({ providedIn: 'root' })
export class OrgChartHttpApiService extends OrgChartApiService {
  private httpClient = inject(HttpClient);
  private route = 'org-chart';

  getOrgChart(query: OrgChartQuery): Observable<OrgChart> {
    return this.httpClient
      .get<OrgChart>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }
}
