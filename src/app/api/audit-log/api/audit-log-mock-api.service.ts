import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { ListPage, MockBackendService } from '@moss-api/shared/http';
import { AuditLogApiService } from './audit-log-api.service';
import type { AuditLogMockStore } from '../data/audit-log-mock-store.data';
import { AuditActor, AuditEntry, AuditQuery } from '../dto/audit-entry.dto';

@Injectable({ providedIn: 'root' })
export class AuditLogMockApiService extends AuditLogApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly store = defer(() => import('../data/audit-log-mock-store.data')).pipe(
    map((data) => new data.AuditLogMockStore()),
    shareReplay(1),
  );

  listAuditEntries(query: AuditQuery): Observable<ListPage<AuditEntry>> {
    return this.answer((store) =>
      store.listAuditEntries(this.mockBackendService.visibleRows(store.entries), query),
    );
  }

  exportAuditEntries(query: AuditQuery): Observable<AuditEntry[]> {
    return this.answer(
      (store) =>
        store.listAuditEntries(this.mockBackendService.visibleRows(store.entries), {
          ...query,
          page: 1,
          limit: store.entries.length || 1,
        }).items,
    );
  }

  listAuditActors(): Observable<AuditActor[]> {
    return this.answer((store) => store.listAuditActors());
  }

  private answer<T>(read: (store: AuditLogMockStore) => T): Observable<T> {
    return this.store.pipe(
      switchMap((store) => this.mockBackendService.respond(() => read(store))),
    );
  }
}
