import { CONTACTS_IMPORT_STATUS_WORDS } from '../data/contacts-import.data';
import { ColumnMapping } from '../types/column-mapping.type';
import { CsvTable } from '../types/csv-table.interface';
import { ImportPreviewRow } from '../types/import-preview-row.interface';

export function toPreviewRows(table: CsvTable, mapping: ColumnMapping): ImportPreviewRow[] {
  const read = (row: string[], index: number | null): string =>
    index === null ? '' : (row[index] ?? '').trim();
  return table.rows.map((row, index) => {
    const name = read(row, mapping.name);
    const email = read(row, mapping.email).toLowerCase();
    const status = CONTACTS_IMPORT_STATUS_WORDS[read(row, mapping.status).toLowerCase()] ?? null;
    const problem = !name
      ? 'name'
      : !email
        ? 'missingEmail'
        : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ? null
          : 'email';
    return {
      line: index + 2,
      name,
      email,
      phone: read(row, mapping.phone),
      company: read(row, mapping.company),
      jobTitle: read(row, mapping.jobTitle),
      status,
      problem,
    };
  });
}
