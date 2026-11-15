import { TxIconName } from '@tectra-ng/icons';
import { TxMascotState } from '@tectra-ng/blocks/mascot';
import { TectraDeepPartial, TectraWizardTokens } from '@tectra-ng/themes';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { MS_IN_SECOND } from '@tectra-ng/utils/date';
import { ContactStatus } from '@moss-api/contacts';
import { ContactsImportField } from '../types/contacts-import-field.enum';
import { ContactsImportStep } from '../types/contacts-import-step.enum';

export const CONTACTS_IMPORT_STEPS: readonly ContactsImportStep[] = [
  ContactsImportStep.Upload,
  ContactsImportStep.Mapping,
  ContactsImportStep.Preview,
  ContactsImportStep.Import,
];

export const CONTACTS_IMPORT_STEP_ICONS: Record<ContactsImportStep, TxIconName> = {
  [ContactsImportStep.Upload]: 'upload',
  [ContactsImportStep.Mapping]: 'sliders-h',
  [ContactsImportStep.Preview]: 'eye',
  [ContactsImportStep.Import]: 'user-plus',
};

export const CONTACTS_IMPORT_FIELDS: readonly ContactsImportField[] = [
  ContactsImportField.Name,
  ContactsImportField.Email,
  ContactsImportField.Phone,
  ContactsImportField.Company,
  ContactsImportField.JobTitle,
  ContactsImportField.Status,
];

export const CONTACTS_IMPORT_REQUIRED: readonly ContactsImportField[] = [
  ContactsImportField.Name,
  ContactsImportField.Email,
];

export const CONTACTS_IMPORT_HEADER_HINTS: Record<ContactsImportField, readonly string[]> = {
  [ContactsImportField.Name]: ['name', 'full name', 'contact', 'person'],
  [ContactsImportField.Email]: ['email', 'e-mail', 'mail'],
  [ContactsImportField.Phone]: ['phone', 'mobile', 'tel', 'telephone'],
  [ContactsImportField.Company]: ['company', 'organisation', 'organization', 'account'],
  [ContactsImportField.JobTitle]: ['title', 'job title', 'position', 'role'],
  [ContactsImportField.Status]: ['status', 'stage', 'lifecycle'],
};

export const CONTACTS_IMPORT_STATUS_WORDS: Record<string, ContactStatus> = {
  lead: ContactStatus.Lead,
  prospect: ContactStatus.Prospect,
  customer: ContactStatus.Customer,
  churned: ContactStatus.Churned,
};

export const CONTACTS_IMPORT_PREVIEW_COLUMNS: readonly TxTableColumn[] = [
  { field: 'line', width: '4rem' },
  { field: 'name', cardTitle: true, minWidth: '12rem' },
  { field: 'problem', width: '9rem' },
];

export const CONTACTS_IMPORT_MASCOT: Record<ContactsImportStep, TxMascotState> = {
  [ContactsImportStep.Upload]: 'idle',
  [ContactsImportStep.Mapping]: 'thinking',
  [ContactsImportStep.Preview]: 'walking',
  [ContactsImportStep.Import]: 'thinking',
};

export const CONTACTS_IMPORT_SAMPLE_URL = '/demo/contacts-sample.csv';

export const CONTACTS_IMPORT_POLL_DELAY = MS_IN_SECOND / 2;

export const CONTACTS_IMPORT_WIZARD_DT: TectraDeepPartial<TectraWizardTokens> = {
  layout: { minHeight: '34rem' },
};
