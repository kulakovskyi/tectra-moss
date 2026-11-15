import { ListQuery } from '@moss-api/shared/http';
import { AuditAction } from './audit-action.enum';
import { AuditEntity } from './audit-entity.enum';
import { AuditValueKind } from './audit-value-kind.enum';

export type AuditValue = string | number | boolean | null;

export interface AuditActor {
  id: string;
  name: string;
}

export interface AuditChange {
  field: string;
  kind: AuditValueKind;
  before: AuditValue;
  after: AuditValue;
  children?: AuditChange[];
}

export interface AuditEntry {
  id: string;
  actor: AuditActor;
  action: AuditAction;
  entity: AuditEntity;
  recordId: string;
  recordName: string;
  changes: AuditChange[];
  ip: string;
  createdAt: string;
}

export interface AuditQuery extends ListQuery {
  actorId: string | null;
  action: AuditAction[];
  from: string | null;
  to: string | null;
}
