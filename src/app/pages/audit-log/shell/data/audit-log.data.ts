import { AuditAction, AuditEntity, AuditQuery } from '@moss-api/audit-log';
import { TxIconName } from '@tectra-ng/icons';
import { TxExportFormat } from '@tectra-ng/ui/export';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { TxTagSeverity } from '@tectra-ng/ui/tag';
import { AuditLogColumn } from '../types/audit-log-column.enum';
import { AuditLogExportColumn } from '../types/audit-log-export-column.interface';

export const AUDIT_LOG_PAGE_SIZE = 10;

export const AUDIT_LOG_PAGE_SIZES = [10, 20, 50];

export const AUDIT_LOG_INITIAL_FILTERS: AuditQuery = {
  page: 1,
  limit: AUDIT_LOG_PAGE_SIZE,
  sortField: 'createdAt',
  sortOrder: 'desc',
  search: '',
  actorId: null,
  action: [],
  from: null,
  to: null,
};

export const AUDIT_LOG_COLUMNS: readonly TxTableColumn[] = [
  { field: AuditLogColumn.CreatedAt, sortable: true, width: '13rem', minWidth: '12rem' },
  { field: AuditLogColumn.Actor, sortable: true, width: '12rem', minWidth: '11rem' },
  { field: AuditLogColumn.Action, sortable: true, width: '8rem', minWidth: '7rem' },
  {
    field: AuditLogColumn.Record,
    sortable: true,
    cardTitle: true,
    width: '20rem',
    minWidth: '14rem',
  },
  { field: AuditLogColumn.Changes, width: '9rem', minWidth: '8rem' },
];

export const AUDIT_LOG_SKELETON_COLUMNS = 5;

export const AUDIT_ACTIONS: readonly AuditAction[] = Object.values(AuditAction);

export const AUDIT_ACTION_SEVERITY: Record<AuditAction, TxTagSeverity> = {
  [AuditAction.Created]: 'success',
  [AuditAction.Updated]: 'info',
  [AuditAction.Deleted]: 'danger',
  [AuditAction.Exported]: 'help',
  [AuditAction.SignedIn]: 'secondary',
  [AuditAction.Invited]: 'primary',
};

export const AUDIT_ENTITY_ICONS: Record<AuditEntity, TxIconName> = {
  [AuditEntity.Contact]: 'user',
  [AuditEntity.Company]: 'building',
  [AuditEntity.Deal]: 'briefcase',
  [AuditEntity.Invoice]: 'file',
  [AuditEntity.User]: 'users',
  [AuditEntity.ApiKey]: 'key',
  [AuditEntity.Workspace]: 'cog',
};

export const AUDIT_CURRENCY = 'USD';

export const AUDIT_EXPORT_FORMATS: readonly TxExportFormat[] = ['csv', 'excel', 'pdf'];

export const AUDIT_EXPORT_COLUMNS: readonly AuditLogExportColumn[] = [
  { key: 'createdAt', field: 'createdAt', type: 'datetime' },
  { key: 'actor', field: 'actor.name' },
  { key: 'action', field: 'action' },
  { key: 'entity', field: 'entity' },
  { key: 'record', field: 'recordName' },
  { key: 'changes', field: 'changes' },
  { key: 'ip', field: 'ip' },
];
