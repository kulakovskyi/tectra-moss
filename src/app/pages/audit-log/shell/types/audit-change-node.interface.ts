import { AuditValue, AuditValueKind } from '@moss-api/audit-log';

export interface AuditChangeNode {
  kind: AuditValueKind;
  before: AuditValue;
  after: AuditValue;
}
