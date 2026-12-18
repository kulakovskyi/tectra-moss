import { InboxFolder } from '@moss-api/inbox';
import { INBOX_FOLDERS } from '../data/inbox.data';

export function toInboxFolder(value: unknown): InboxFolder {
  return INBOX_FOLDERS.find((folder) => folder === value) ?? InboxFolder.All;
}
