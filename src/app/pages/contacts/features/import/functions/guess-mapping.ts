import { CONTACTS_IMPORT_FIELDS, CONTACTS_IMPORT_HEADER_HINTS } from '../data/contacts-import.data';
import { ColumnMapping } from '../types/column-mapping.type';

export function guessMapping(headers: readonly string[]): ColumnMapping {
  const normalized = headers.map((header) => header.trim().toLowerCase());
  return Object.fromEntries(
    CONTACTS_IMPORT_FIELDS.map((field) => {
      const hints = CONTACTS_IMPORT_HEADER_HINTS[field];
      const exact = normalized.findIndex((header) => hints.includes(header));
      const partial = normalized.findIndex((header) => hints.some((hint) => header.includes(hint)));
      const index = exact >= 0 ? exact : partial;
      return [field, index >= 0 ? index : null];
    }),
  ) as ColumnMapping;
}
