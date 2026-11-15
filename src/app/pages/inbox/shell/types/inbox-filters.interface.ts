import { InboxFolder } from '@moss-api/inbox';

export interface InboxFilters {
  folder: InboxFolder;
  search: string;
}
