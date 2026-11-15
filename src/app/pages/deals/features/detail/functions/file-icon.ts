import { TxIconName } from '@tectra-ng/icons';

export function fileIcon(type: string, name: string): TxIconName {
  const lower = name.toLowerCase();
  if (type.startsWith('image/')) {
    return 'image';
  }
  if (type === 'application/pdf' || lower.endsWith('.pdf')) {
    return 'file-pdf';
  }
  if (type === 'text/csv' || lower.endsWith('.csv') || lower.endsWith('.xlsx')) {
    return 'file-excel';
  }
  if (lower.endsWith('.docx')) {
    return 'file-word';
  }
  return 'file';
}
