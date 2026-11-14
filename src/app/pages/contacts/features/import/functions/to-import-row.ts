import { ContactsImportRow } from '@moss-api/contacts';
import { ImportPreviewRow } from '../types/import-preview-row.interface';

export function toImportRow(row: ImportPreviewRow): ContactsImportRow {
  return {
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    jobTitle: row.jobTitle,
    status: row.status,
  };
}
