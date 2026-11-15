import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { AuditLogApiService } from './audit-log-api.service';
import { AuditActor, AuditEntry, AuditQuery } from '../dto/audit-entry.dto';

@Injectable({ providedIn: 'root' })
export class AuditLogHttpApiService extends AuditLogApiService {
  private httpClient = inject(HttpClient);
  private route = 'audit-log';

  listAuditEntries(query: AuditQuery): Observable<ListPage<AuditEntry>> {
    return this.httpClient
      .get<ListPage<AuditEntry>>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  exportAuditEntries(query: AuditQuery): Observable<AuditEntry[]> {
    return this.httpClient
      .get<AuditEntry[]>(`${this.route}/export`, {
        params: buildHttpParams({ ...query, page: null, limit: null }),
      })
      .pipe(retryHttpReads());
  }

  listAuditActors(): Observable<AuditActor[]> {
    return this.httpClient.get<AuditActor[]>(`${this.route}/actors`).pipe(retryHttpReads());
  }
}
