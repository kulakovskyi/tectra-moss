import { provideTranslocoScope } from '@jsverse/transloco';
import { AUDIT_LOG_SCOPE } from '../data/audit-log-scope.data';

export function provideAuditLogPageScope() {
  return provideTranslocoScope(AUDIT_LOG_SCOPE);
}
