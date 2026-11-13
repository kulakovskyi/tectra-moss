import { TxExportFormat } from '@tectra-ng/ui/export';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { ContactsColumn } from '../types/contacts-column.enum';
import { ContactsExportColumn } from '../types/contacts-export-column.interface';

const CONFIGURABLE: Partial<TxTableColumn> = {
  sortable: true,
  reorderable: true,
  resizable: true,
  hideable: true,
};

export const CONTACTS_COLUMNS: readonly TxTableColumn[] = [
  {
    field: ContactsColumn.Name,
    sortable: true,
    resizable: true,
    frozen: 'start',
    cardTitle: true,
    width: '14rem',
    minWidth: '13rem',
  },
  { ...CONFIGURABLE, field: ContactsColumn.Company, width: '11rem', minWidth: '10rem' },
  { ...CONFIGURABLE, field: ContactsColumn.Status, width: '7.5rem', minWidth: '7.5rem' },
  {
    ...CONFIGURABLE,
    field: ContactsColumn.Owner,
    width: '8.5rem',
    minWidth: '8.5rem',
    hideInCard: true,
  },
  { ...CONFIGURABLE, field: ContactsColumn.LastActivity, width: '8rem', minWidth: '8rem' },
  {
    ...CONFIGURABLE,
    field: ContactsColumn.Created,
    width: '8rem',
    minWidth: '8rem',
    hideInCard: true,
  },
];

export const CONTACTS_INLINE_ACTIONS = 2;

export const CONTACTS_SKELETON_COLUMNS = 6;

export const CONTACTS_EXPORT_FORMATS: readonly TxExportFormat[] = ['csv', 'excel', 'pdf'];

export const CONTACTS_EXPORT_COLUMNS: readonly ContactsExportColumn[] = [
  { key: 'name', field: 'name' },
  { key: 'email', field: 'email' },
  { key: 'phone', field: 'phone' },
  { key: 'company', field: 'company' },
  { key: 'jobTitle', field: 'jobTitle' },
  { key: 'status', field: 'status' },
  { key: 'owner', field: 'owner.name' },
  { key: 'lastActivityAt', field: 'lastActivityAt', type: 'datetime' },
  { key: 'createdAt', field: 'createdAt', type: 'date' },
];
