import { ContactsImportField } from './contacts-import-field.enum';

export interface MappingRow {
  field: ContactsImportField;
  column: number | null;
  required: boolean;
  missing: boolean;
  example: string;
}
