import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { AuditActor, AuditEntry, AuditQuery } from '../dto/audit-entry.dto';

export abstract class AuditLogApiService {
  abstract listAuditEntries(query: AuditQuery): Observable<ListPage<AuditEntry>>;
  abstract exportAuditEntries(query: AuditQuery): Observable<AuditEntry[]>;
  abstract listAuditActors(): Observable<AuditActor[]>;
}
