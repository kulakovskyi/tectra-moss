import { ContactsImportField } from './contacts-import-field.enum';

export interface FieldMappingChange {
  field: ContactsImportField;
  column: number | null;
}
