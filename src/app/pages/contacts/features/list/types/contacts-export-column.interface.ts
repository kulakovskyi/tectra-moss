import { TxExportValueType } from '@tectra-ng/ui/export';

export interface ContactsExportColumn {
  key: string;
  field: string;
  type?: TxExportValueType;
}
