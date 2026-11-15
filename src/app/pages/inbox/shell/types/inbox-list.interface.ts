import { InboxConversation } from '@moss-api/inbox';

export interface InboxList {
  items: InboxConversation[];
  total: number;
}
