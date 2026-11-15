import { TxTabValue } from '@tectra-ng/ui/tabs';
import { InboxFolder } from '@moss-api/inbox';
import { INBOX_FOLDERS } from '../data/inbox.data';

export function toInboxFolder(value: TxTabValue | undefined): InboxFolder {
  return INBOX_FOLDERS.find((folder) => folder === value) ?? InboxFolder.All;
}
