import { ListQuery } from '@moss-api/shared/http';
import { ContactStatus } from './contact-status.enum';

export interface ContactOwner {
  id: string;
  name: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  status: ContactStatus;
  owner: ContactOwner;
  lastActivityAt: string | null;
  createdAt: string;
}

export interface ContactDraft {
  name: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  status: ContactStatus;
  ownerId: string;
}

export interface ContactsQuery extends ListQuery {
  status: ContactStatus[];
  ownerId: string | null;
}

export interface ContactsBulkPatch {
  status?: ContactStatus;
  ownerId?: string;
}

export interface ContactsBulkUpdate extends ContactsBulkPatch {
  ids: string[];
}
