import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { AuditLogApiService } from '../api/audit-log-api.service';
import { AuditLogHttpApiService } from '../api/audit-log-http-api.service';
import { AuditLogMockApiService } from '../api/audit-log-mock-api.service';

export function provideAuditLogApi(mode: ApiMode): Provider {
  return {
    provide: AuditLogApiService,
    useExisting: mode === 'http' ? AuditLogHttpApiService : AuditLogMockApiService,
  };
}
