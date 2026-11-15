import { TxExportValueType } from '@tectra-ng/ui/export';

export interface AuditLogExportColumn {
  key: string;
  field: string;
  type?: TxExportValueType;
}
