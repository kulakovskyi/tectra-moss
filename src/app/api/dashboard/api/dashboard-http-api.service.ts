import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { DashboardApiService } from './dashboard-api.service';
import { Dashboard } from '../dto/dashboard.dto';

@Injectable({ providedIn: 'root' })
export class DashboardHttpApiService extends DashboardApiService {
  private httpClient = inject(HttpClient);
  private route = 'dashboard';

  getDashboard(): Observable<Dashboard> {
    return this.httpClient.get<Dashboard>(this.route).pipe(retryHttpReads());
  }
}
