import { ContactsImportRow } from '@moss-api/contacts';

export interface ImportPreviewRow extends ContactsImportRow {
  line: number;
  problem: 'name' | 'missingEmail' | 'email' | null;
}
