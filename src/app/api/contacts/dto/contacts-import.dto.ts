import { ContactStatus } from './contact-status.enum';
import { ContactsImportStatus } from './contacts-import-status.enum';

export interface ContactsImportRow {
  name: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  status: ContactStatus | null;
}

export interface ContactsImportJob {
  id: string;
  status: ContactsImportStatus;
  total: number;
  processed: number;
  created: number;
  skipped: number;
}
