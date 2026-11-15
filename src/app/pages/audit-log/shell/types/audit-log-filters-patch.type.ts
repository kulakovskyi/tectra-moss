import { AuditQuery } from '@moss-api/audit-log';

export type AuditLogFiltersPatch = Partial<
  Pick<AuditQuery, 'search' | 'actorId' | 'action' | 'from' | 'to'>
>;
